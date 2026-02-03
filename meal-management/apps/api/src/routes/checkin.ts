import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import prisma from '../lib/prisma.js';

const router: Router = Router();

// POST /api/checkin/manual - Manual checkin by Admin
router.post('/manual', authenticate, authorize('ADMIN_KITCHEN', 'ADMIN_SYSTEM'), async (req, res) => {
    try {
        const { mealEventId, employeeCode, secretCode } = req.body;

        if (!mealEventId || !employeeCode || !secretCode) {
            return res.status(400).json({ success: false, error: 'Thiếu thông tin check-in' });
        }

        // 1. Verify Employee & Secret Code
        const account = await prisma.account.findFirst({
            where: {
                employee: { employeeCode },
                secretCode,
                isActive: true
            },
            include: { employee: true }
        });

        if (!account) {
            return res.status(400).json({ success: false, error: 'Mã nhân viên hoặc mã bí mật không chính xác' });
        }

        const employeeId = account.employee.id;

        // 2. Verify Meal Status
        const meal = await prisma.mealEvent.findUnique({ where: { id: mealEventId } });
        if (!meal || meal.status !== 'IN_PROGRESS') {
            return res.status(400).json({ success: false, error: 'Bữa ăn hiện không trong thời gian check-in' });
        }

        // 3. Verify Registration
        const registration = await prisma.registration.findFirst({
            where: { mealEventId, employeeId, isCancelled: false }
        });

        if (!registration) {
            return res.status(400).json({ success: false, error: 'Nhân viên chưa đăng ký hoặc đã bị hủy suất ăn này' });
        }

        // 4. Create CheckinLog
        const checkin = await prisma.checkinLog.upsert({
            where: {
                mealEventId_employeeId: { mealEventId, employeeId }
            },
            update: { method: 'MANUAL', checkinTime: new Date() },
            create: {
                mealEventId,
                employeeId,
                method: 'MANUAL'
            }
        });

        // Notify via Socket (optional but good for real-time dashboard)
        const io = req.app.get('io');
        io.to(`meal-${mealEventId}`).emit('new-checkin', checkin);

        res.json({ success: true, data: checkin });
    } catch (error) {
        console.error('Manual checkin error:', error);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

// POST /api/checkin/scan-employee - Employee scan QR (token processed by Admin/Scanner)
router.post('/scan-employee', authenticate, authorize('ADMIN_KITCHEN', 'ADMIN_SYSTEM'), async (req, res) => {
    try {
        const { mealEventId, employeeId } = req.body;

        if (!mealEventId || !employeeId) {
            return res.status(400).json({ success: false, error: 'Thiếu thông tin quét mã' });
        }

        // 1. Verify Meal Status
        const meal = await prisma.mealEvent.findUnique({ where: { id: mealEventId } });
        if (!meal || meal.status !== 'IN_PROGRESS') {
            return res.status(400).json({ success: false, error: 'Bữa ăn không khả dụng' });
        }

        // 2. Verify Registration
        const registration = await prisma.registration.findFirst({
            where: { mealEventId, employeeId, isCancelled: false }
        });

        if (!registration) {
            return res.status(400).json({ success: false, error: 'Nhân viên chưa đăng ký suất ăn này' });
        }

        // 3. Log Check-in
        const checkin = await prisma.checkinLog.upsert({
            where: {
                mealEventId_employeeId: { mealEventId, employeeId }
            },
            update: { method: 'QR_SCAN', checkinTime: new Date() },
            create: {
                mealEventId,
                employeeId,
                method: 'QR_SCAN'
            }
        });

        const io = req.app.get('io');
        io.to(`meal-${mealEventId}`).emit('new-checkin', checkin);

        res.json({ success: true, data: checkin });
    } catch (error) {
        console.error('Scan employee error:', error);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

export default router;
