
import { describe, it, expect } from 'vitest';
import { calculateReportStats } from '../utils/reportUtils';
import { addDays, subDays } from 'date-fns';

describe('calculateReportStats', () => {
    const today = new Date();
    const yesterday = subDays(today, 1);
    const tomorrow = addDays(today, 1);

    const mockEmp = {
        id: 'user-1',
        employeeCode: 'EMP001',
        fullName: 'Test User',
        department: { name: 'IT' }
    };

    it('Scenario 1: Future Meal (Active/No Checkin)', () => {
        // Active registration tomorrow. No checkin.
        // Expected: Meals=1, Skipped=0, Cost=25000
        const registrations = [{
            mealEventId: 'evt-1',
            isCancelled: false,
            mealEvent: { mealDate: tomorrow, mealType: 'LUNCH' }
        }];
        const checkins: any[] = [];

        const result = calculateReportStats(mockEmp, checkins, registrations);

        expect(result.meals).toBe(1);
        expect(result.skipped).toBe(0);
        expect(result.total).toBe(25000);
    });

    it('Scenario 2: Past Missed (Active/No Checkin)', () => {
        // Active registration yesterday. No checkin.
        // Expected: Meals=1, Skipped=1, Cost=25000
        const registrations = [{
            mealEventId: 'evt-2',
            isCancelled: false,
            mealEvent: { mealDate: yesterday, mealType: 'LUNCH' }
        }];
        const checkins: any[] = [];

        const result = calculateReportStats(mockEmp, checkins, registrations);

        expect(result.meals).toBe(1);
        expect(result.skipped).toBe(1);
        expect(result.total).toBe(25000);
    });

    it('Scenario 3: Past Eaten (Active/Checkin)', () => {
        // Active registration yesterday. Checked in.
        // Expected: Meals=1, Skipped=0, Cost=25000
        const registrations = [{
            mealEventId: 'evt-3',
            isCancelled: false,
            mealEvent: { mealDate: yesterday, mealType: 'LUNCH' }
        }];
        const checkins = [{
            mealEventId: 'evt-3',
            checkinTime: yesterday
        }];

        const result = calculateReportStats(mockEmp, checkins, registrations);

        expect(result.meals).toBe(1);
        expect(result.skipped).toBe(0);
        expect(result.total).toBe(25000);
    });

    it('Scenario 4: Cancelled Meal', () => {
        // Cancelled registration.
        // The ROUTE filters out cancelled regs before calling this function usually.
        // But if we pass it in (assuming calling logic might change), how does it behave?
        // Wait, the FUNCTION `calculateReportStats` assumes it receives the LIST to process.
        // If the query filters it, then it's fine.
        // If the query DOES NOT filter it, we might count it.
        // The current implementation iterates ALL `registrations` passed to it.
        // So if we pass a cancelled one, it WILL count it.
        // This implies the CALLER (route handler) must filter.
        // OR the function should check `isCancelled`.
        // Let's verify `reports.ts` query:
        // `registrations: { where: { isCancelled: false } }` -> It IS filtered at DB level.
        // So this test is just ensuring clarity that the function counts what it is given.

        const registrations = [{
            mealEventId: 'evt-4',
            isCancelled: true, // Should logic handle this?
            mealEvent: { mealDate: tomorrow, mealType: 'LUNCH' }
        }];
        const checkins: any[] = [];

        const result = calculateReportStats(mockEmp, checkins, registrations);

        // Current logic counts EVERYTHING passed to it.
        expect(result.meals).toBe(1);
    });

    it('Scenario 5: Mixed Collection', () => {
        const registrations = [
            { mealEventId: '1', isCancelled: false, mealEvent: { mealDate: tomorrow } }, // Future (1, 0)
            { mealEventId: '2', isCancelled: false, mealEvent: { mealDate: yesterday } }, // Past Missed (1, 1)
            { mealEventId: '3', isCancelled: false, mealEvent: { mealDate: yesterday } }, // Past Eaten (1, 0)
        ];
        const checkins = [
            { mealEventId: '3' }
        ];

        const result = calculateReportStats(mockEmp, checkins, registrations);

        expect(result.meals).toBe(3);
        expect(result.skipped).toBe(1); // Only #2 is skipped
        expect(result.total).toBe(75000);
    });
});
