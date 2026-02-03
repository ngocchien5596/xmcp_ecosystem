
import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import prisma from '../lib/prisma.js';
import { startOfDay, endOfDay, parseISO } from 'date-fns';
import { calculateReportStats } from '../utils/reportUtils.js';

const router: Router = Router();
const MEAL_PRICE = 25000; // Hardcoded for now, should be in SystemConfig

// GET /api/reports/summary
// TEMPORARY DEBUG: Allowed all authenticated users
router.get('/summary', authenticate, async (req, res) => {
    console.log('📨 GET /api/reports/summary hit!', req.query);
    try {
        const { startDate, endDate, search } = req.query;

        if (!startDate || !endDate) {
            return res.status(400).json({ success: false, error: 'startDate and endDate are required' });
        }

        const start = startOfDay(parseISO(startDate as string));
        const end = endOfDay(parseISO(endDate as string));
        const searchTerm = search ? (search as string).toLowerCase() : undefined;

        // Fetch employees with their registrations and checkins within the range
        // We filter employees based on search term if provided
        const whereEmployee: any = {};
        if (searchTerm) {
            whereEmployee.OR = [
                { fullName: { contains: searchTerm, mode: 'insensitive' } },
                { employeeCode: { contains: searchTerm, mode: 'insensitive' } }
            ];
        }

        // We need:
        // 1. All employees (filtered by search)
        // 2. Their registrations in the date range (Active only)
        // 3. Their checkins in the date range

        const employees = await prisma.employee.findMany({
            where: whereEmployee,
            include: {
                department: true,
                registrations: {
                    where: {
                        isCancelled: false,
                        mealEvent: {
                            mealDate: {
                                gte: start,
                                lte: end
                            }
                        }
                    },
                    include: {
                        mealEvent: true
                    }
                },
                checkins: {
                    where: {
                        mealEvent: {
                            mealDate: {
                                gte: start,
                                lte: end
                            }
                        }
                    },
                    include: {
                        mealEvent: true
                    }
                }
            },
            orderBy: { employeeCode: 'asc' }
        });

        const reportData = employees.map(emp => {
            const registrations = emp.registrations;
            const checkins = emp.checkins;

            // Total Meals = Eaten (Checkins)
            // Wait, per dashboard logic:
            // "meals": usually refers to REGISTERED meals?
            // "skipped": Registered but NOT checked in.
            // "total": Cost.

            // Let's stick to Dashboard approach:
            // "Bữa đã ăn" (Eaten)
            // "Bữa bỏ lỡ" (Skipped)

            return calculateReportStats(emp, emp.checkins, emp.registrations);
        });

        // Calculate Totals for Top Cards
        const kpi = {
            totalMeals: reportData.reduce((acc, curr) => acc + curr.meals, 0),
            totalSkipped: reportData.reduce((acc, curr) => acc + curr.skipped, 0),
            totalCost: reportData.reduce((acc, curr) => acc + curr.total, 0),
            avgPerDay: 0 // Placeholder, hard to calc without unique days count
        };

        // Determine unique days in range roughly
        const uniqueDays = new Set(
            employees.flatMap(e => e.registrations.map(r => r.mealEvent.mealDate.toISOString().split('T')[0]))
        ).size;

        kpi.avgPerDay = uniqueDays > 0 ? Math.round(kpi.totalMeals / uniqueDays) : 0;

        res.json({
            success: true,
            data: {
                summary: kpi,
                details: reportData
            }
        });

    } catch (error) {
        console.error('Report summary error:', error);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

export default router;
