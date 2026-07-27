import axios from 'axios';
import { useNotificationStore } from "@notification"

// Пути
const getAuthRefreshPath = () => 'auth/auth/refresh-token';
const getAuthLoginPass = () => 'auth/auth/auth_login_pass';
const getBaseUrl = () => process.env.NODE_ENV === 'development' ? '/api/wfm/' : '/wfm/';

// Инициализация axios
const apiClient = axios.create({
  baseURL: getBaseUrl(),
  timeout: 30000, // 30 секунд таймаут
  headers: {
    'Content-Type': 'application/json;charset=utf-8',
    'X-Requested-With': 'XMLHttpRequest'
  }
});

// Функции для работы с аутентификацией
const getAuthData = () => JSON.parse(localStorage.getItem("authData"));
const setAuthData = (data) => localStorage.setItem("authData", JSON.stringify(data));
const clearAuthData = () => localStorage.removeItem("authData");

// Перехватчик запросов для добавления токена
apiClient.interceptors.request.use(config => {
  const authData = getAuthData();
  if (authData?.token) {
    config.headers.Authorization = `Bearer ${authData.token}`;
  }
  return config;
}, error => Promise.reject(error));

// Перехватчик ответов для обработки ошибок
apiClient.interceptors.response.use(
  (response) => {
    // Если сервер вернул 200, но с флагом ошибки

    if (response.data.error) {
      const errorMessages = Object.values(response.data.error).join(". ");
      const notification = useNotificationStore();
      notification.set({ error: errorMessages });
    }
    return response
  },
  async error => {
    const originalRequest = error.config;
    if (error.response) {
      const notification = useNotificationStore();
      const { status, data } = error.response;

      if (status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;
        try {
          const newToken = await refreshToken();
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return apiClient(originalRequest);
        } catch (refreshError) {
          clearAuthData();
          window.location.href = '/wfm/auth/auth/login';
          return Promise.reject(refreshError);
        }
      }
      switch (status) {
        case 403:
            notification.set({ error: 'Доступ запрещен' });
            break;
        case 404:
            notification.set({ error: 'Ресурс не найден' });
            break;
        case 500:
            notification.set({ error: 'Ошибка сервера' });
            break;
        default:
            notification.set({ error: 'Произошла ошибка' });
      }
    } else if (error.request) {
      notification.set({ error: 'Сервер недоступен' });
    } else {
      notification.set({ error: error.message });
    }
    return Promise.reject(error);
  }
);

// Функция обновления токена
async function refreshToken() {
  const response = await apiClient.post(getAuthRefreshPath());

  if (!response.data || typeof response.data !== 'object') {
    throw new Error('Invalid token refresh response');
  }

  const { user, token, role } = response.data;
  const authData = {
    user: {
      employee_id: user.employee_id,
      post_id: user.post_id,
      subdivision_id: user.subdivision_id,
      fio: user.fio,
      username: user.username,
    },
    token,
    role
  };

  clearAuthData();
  setAuthData(authData);

  return token;
}

export default {
  async getData(path) {
    const response = await apiClient.get(path);
    return response.data;
  },
  async sendData(path, payload) {
    const response = await apiClient.post(path, payload);
    return response.data
  },
}