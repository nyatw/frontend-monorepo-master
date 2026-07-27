import { useDate } from 'vuetify'

export function useCustomDate() {
    const date = useDate();

    function parseDate(dateTimeString, format = 'auto') {
        if (!dateTimeString) return new Date();

        const regexPatterns = {
            month: /^(\d{2})\.(\d{4})$/,
            date: /^(\d{2})\.(\d{2})\.(\d{4})$/,
            datetime: /^(\d{2})\.(\d{2})\.(\d{4}) (\d{2}):(\d{2})(?::(\d{2}))?$/
        };

        const formatHandlers = {
            month: () => {
                const match = dateTimeString.match(regexPatterns.month);
                if (!match) return false;
                const [_, month, year] = match;
                return new Date(Number(year), Number(month) - 1);
            },
            date: () => {
                const match = dateTimeString.match(regexPatterns.date);
                if (!match) return false;
                const [_, day, month, year] = match;
                return new Date(Number(year), Number(month) - 1, Number(day));
            },
            datetime: () => {
                const match = dateTimeString.match(regexPatterns.datetime);
                if (!match) return false;
                const [_, day, month, year, hours, minutes, seconds = 0] = match;
                return new Date(
                    Number(year),
                    Number(month) - 1,
                    Number(day),
                    Number(hours),
                    Number(minutes),
                    Number(seconds || 0)
                );
            },
            auto: () => {
                if (regexPatterns.datetime.test(dateTimeString))
                    return formatHandlers.datetime();
                if (regexPatterns.month.test(dateTimeString))
                    return formatHandlers.month();
                if (regexPatterns.date.test(dateTimeString))
                    return formatHandlers.date();
                return false;
            }
        };

        try {
            const handler = formatHandlers[format] || formatHandlers.auto;
            const result = handler();
            return result === false ? false : result;
        } catch {
            return false;
        }
    }

    function getDate(selectDate = new Date()) {
        return {
            full: date.format(selectDate, 'keyboardDateTime'),
            date: date.format(selectDate, 'ddmmyy'),
            month: date.format(selectDate, 'mmyy'),
        };
    }

    function nextDate(selectDate, num, format) {
        const parsed = parseDate(selectDate)
        if (!parsed) return selectDate
        
        const newDate = format === 'mmyy' 
            ? date.addMonths(parsed, num)
            : date.addDays(parsed, num)
            
        return date.format(newDate, format)
    }

    return {
        getDate,
        parseDate,
        nextDate
    };
}