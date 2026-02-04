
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
    const now = new Date();

    registrations.forEach(reg => {
        totalRegistered++;
        // Check if eaten
        if (checkinMap.has(reg.mealEventId)) {
            totalEaten++;
        } else {
            // Only count as skipped if date is past
            const mealDate = new Date(reg.mealEvent.mealDate);
            // Compare only dates (set to 00:00:00)
            const d1 = new Date(mealDate).setHours(0, 0, 0, 0);
            const d2 = new Date(now).setHours(0, 0, 0, 0);

            if (d1 < d2) {
                totalSkipped++;
            }
        }
    });

    return {
        id: emp.id,
        empCode: emp.employeeCode,
        name: emp.fullName || 'N/A',
        department: emp.department ? emp.department.name : 'N/A',
        meals: totalRegistered,
        eaten: totalEaten,
        skipped: totalSkipped,
        total: (totalEaten + totalSkipped) * MEAL_PRICE
    };
}
