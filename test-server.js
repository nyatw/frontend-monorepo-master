const http = require('http')

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json')

  const url = req.url.split('?')[0]

  switch (url) {
    case '/wfm/app_versions/get_app_version':
      res.writeHead(200)
      res.end(JSON.stringify({
        app_name: "График работы",
        app_version: "0.0.1"
      }))
      break

    case '/wfm/schedule_params/get_reference':
      res.writeHead(200)
      res.end(JSON.stringify({
        types: [
          { id: 1, name: 'Отсутствие на работе' },
          { id: 2, name: 'Отсутствие на линии' },
        ],
        subtypes: [
          { id: 3, name: 'Дежурство' },
          { id: 4, name: 'Обучение' }
        ]
      }))
      break

    case '/wfm/schedule_params/get_params':
      res.writeHead(200)
      res.end(JSON.stringify({
        customSg: [{ custom_sg_id: 3333, name: 'customSG1' }],
        sg: [{ sg_id: 333, name: 'SG1' }],
        eventTypes: [],
        heads: [
          { person_id: 11, name: 'Иванов Иван Иванович', unit: 1, sub: 12 },
          { person_id: 12, name: 'Петров Петр Петрович', unit: 2, sub: 13 }
        ],
        posts: [
          { post_id: 111, name: 'Агент', unit: 1, sub: 12 },
          { post_id: 112, name: 'Старший агент', unit: 1, sub: 12 },
          { post_id: 113, name: 'Агент исх.', unit: 2, sub: 13 },
          { post_id: 114, name: 'Старший агент исх.', unit: 2, sub: 13 },
        ],
        units: [
          { unit_id: 1, name: 'Агенты города №1'},
          { unit_id: 2, name: 'Агенты города №2'},
        ],
        sub: [
          { sub_id: 12, name: 'Группа входящих звонков' },
          { sub_id: 13, name: 'Группа исходящих звонков' },
        ]
      }))
      break

    case '/wfm/schedule/get_plan_by_month':
      res.writeHead(200)
      res.end(JSON.stringify({
        plan: [
          { date: '01.07.2026', value: 340 },
          { date: '02.07.2026', value: 140 },
          { date: '03.07.2026', value: 240 },
          { date: '04.07.2026', value: 440 },
          { date: '05.07.2026', value: 340 },
          { date: '06.07.2026', value: 240 },
          { date: '07.07.2026', value: 140 },
          { date: '08.07.2026', value: 440 },
          { date: '09.07.2026', value: 240 },
        ],
        ubo: [
          { date: '01.07.2026', value: 0.5 },
          { date: '02.07.2026', value: 0.2 },
          { date: '03.07.2026', value: 1.5 },
          { date: '04.07.2026', value: 0.7 },
          { date: '05.07.2026', value: 0.3 },
          { date: '06.07.2026', value: 1 },
          { date: '07.07.2026', value: 2.2 },
          { date: '08.07.2026', value: 1.2 },
          { date: '09.07.2026', value: 1.1 },
        ]
      }))
      break

    case '/wfm/schedule/get_staff_by_month':
      res.writeHead(200)
      res.end(JSON.stringify([
        {
          fio: 'Семенов Семен Семенович',
          unit_id: 1,
          sub_id: 12,
          person_id: 12345,
          plan_h_month: 11,
          plan_h_year: 110,
          not_m_hours: 1900,
          shifts: [
            {
              start_date: '01.07.2026',
              end_date: '01.07.2026',
              shift_start: '10:00',
              shift_end: '20:00',
              shift_duration: 10,
              shift_id: 101564347,
              type: 1,
              visited: 1,
              lunch: 3600,
            },{
              start_date: '02.07.2026',
              end_date: '02.07.2026',
              shift_start: '10:00',
              shift_end: '20:00',
              shift_duration: 10,
              shift_id: 101564348,
              type: 1,
              visited: 1,
              lunch: 3600,
            },
          ],
        },
      ]))
      break

    default:
      res.writeHead(200)
      res.end(JSON.stringify({
        message: 'Прокси работает!',
        url: req.url
      }))
  }
})

server.listen(8080, () => {
  console.log('Тестовый сервер на http://localhost:8080')
})