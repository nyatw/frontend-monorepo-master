// composables/useScheduleCalculations.js
export function useScheduleCalculations() {
    
    function getFactTabelData(shifts) {
        if (!shifts?.length) return 0
        
        const plannedHours = shifts.filter(item => item.options?.shift?.type === 1) // Плановая смена
        
        const plannedShiftsDuration = plannedHours.reduce((sum, item) => {
            const duration = +item.shift_duration - (+item.options?.lunch?.duration || 0) / 3600
            return sum + (item.options?.shift?.visited !== 2 ? duration : 0)
        }, 0)
        
        return Math.round(plannedShiftsDuration)
    }

    function getFactData(shifts) {
        if (!shifts?.length) return 0
        
        const plannedHours = shifts.filter(item => item.options?.shift?.type === 1)
        const rzoHours = shifts.filter(item => item.options?.shift?.type === 2) // РЗО
        const zamenaHours = shifts.filter(item => item.options?.shift?.type === 4) // Замена

        const plannedDuration = plannedHours.reduce((sum, item) => {
            const duration = +item.shift_duration - (+item.options?.lunch?.duration || 0) / 3600
            return sum + (item.options?.shift?.visited === 1 ? duration : 0)
        }, 0)

        const rzoDuration = rzoHours.reduce((sum, item) => {
            return sum + (parseInt(item.options?.shift?.visited) === 1
                ? Math.floor(item.shift_duration) - (+item.options?.lunch?.duration || 0) / 3600
                : 0)
        }, 0)

        const zamenaDuration = zamenaHours.reduce((sum, item) => {
            return sum + (parseInt(item.options?.shift?.visited) === 1
                ? Math.floor(item.shift_duration) - (+item.options?.lunch?.duration || 0) / 3600
                : 0)
        }, 0)

        return Math.round(plannedDuration + rzoDuration + zamenaDuration)
    }

    function getWorkingTimeByMonth(agent) {
        return agent.planned_hours_by_month || 0
    }

    function getWorkingTimeByYear(agent) {
        return agent.planned_hours_by_year || 0
    }

    function getNotCurrentMonthPlannedHours(agent) {
        return agent.not_current_month_hours
            ? Math.round(parseFloat(agent.not_current_month_hours))
            : 0
    }

    function calculateRowData(agent) {
        const factTabel = getFactTabelData(agent.shifts)
        const workingYear = getWorkingTimeByYear(agent)
        const notCurrentPlanned = getNotCurrentMonthPlannedHours(agent)
        const factData = getFactData(agent.shifts)
        const workingMonth = getWorkingTimeByMonth(agent)

        return {
            yearPlan: workingYear,
            yearDeviation: notCurrentPlanned - workingYear + factTabel,
            yearFact: notCurrentPlanned + factTabel,
            monthPlan: workingMonth,
            monthDeviation: factTabel - workingMonth,
            monthFactTabel: factTabel,
            monthFact: factData,
        }
    }

    return {
        getFactTabelData,
        getFactData,
        calculateRowData
    }
}