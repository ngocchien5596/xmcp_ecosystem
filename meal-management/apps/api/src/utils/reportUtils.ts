
// Logic for calculating report stats
// Extracted for testability

const MEAL_PRICE = 25000;

export function calculateReportStats(
    emp: any,
    checkins: any[],
    registrations: any[]
) {
    let totalRegistered = 0;
    let totalEaten = 0;
    let totalSkipped = 0;

    // Map MealEventId -> Checkin Status
    const checkinMap = new Set(checkins.map(c => c.mealEventId));

    registrations.forEach(reg => {
        totalRegistered++;
        // Check if eaten
        if (checkinMap.has(reg.mealEventId)) {
            totalEaten++;
        } else {
            // Only count as skipped if date is past
            const isPast = new Date(reg.mealEvent.mealDate) < new Date();
            if (isPast) {
                totalSkipped++;
            }
        }
    });

    return {
        id: emp.id,
        empCode: emp.employeeCode,
        name: emp.fullName,
        department: emp.department ? emp.department.name : 'N/A',
        meals: totalRegistered,
        skipped: totalSkipped,
        total: totalRegistered * MEAL_PRICE
    };
}
