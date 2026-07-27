export function useGenerated() {

    function generatedId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
    }

    function generatedDays(date) {
        if (!date) return [];

        const parts = date.split('.');
        let month, year;

        if (parts.length === 2) {
            month = parseInt(parts[0]);
            year = parseInt(parts[1]);
        } else {
            return [];
        }

        const daysInMonth = new Date(year, month, 0).getDate();

        return Array.from({ length: daysInMonth }, (_, i) => {
            return new Date(year, month - 1, i + 1);
        });
    }

    return {
        generatedId,
        generatedDays
    }
}