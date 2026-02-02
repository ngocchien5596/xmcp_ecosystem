import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate, authorize, AuthRequest } from '../middleware/auth.js';

const router = Router();
const prisma = new PrismaClient();

// GET /api/config - Get all configs
router.get('/', authenticate, async (req, res, next) => {
    try {
        const configs = await prisma.systemConfig.findMany();

        const configMap: Record<string, string> = {};
        configs.forEach(c => {
            configMap[c.key] = c.value;
        });

        res.json({
            success: true,
            data: configMap,
        });
    } catch (error) {
        next(error);
    }
});

// PUT /api/config/:key - Update config
router.put('/:key', authenticate, authorize('ADMIN_SYSTEM'), async (req: AuthRequest, res, next) => {
    try {
        const { key } = req.params;
        const { value } = req.body;

        if (!value) {
            return res.status(400).json({
                success: false,
                error: { message: 'Value is required', code: 'VALIDATION_ERROR' },
            });
        }

        const config = await prisma.systemConfig.upsert({
            where: { key },
            update: { value, updatedBy: req.user!.id },
            create: { key, value, updatedBy: req.user!.id },
        });

        res.json({
            success: true,
            data: config,
            message: 'Cập nhật cấu hình thành công',
        });
    } catch (error) {
        next(error);
    }
});

// GET /api/config/presets - Get registration presets
router.get('/presets', authenticate, async (req, res, next) => {
    try {
        const presets = await prisma.registrationPreset.findMany();

        res.json({
            success: true,
            data: presets,
        });
    } catch (error) {
        next(error);
    }
});

// GET /api/config/departments - Get departments
router.get('/departments', authenticate, async (req, res, next) => {
    try {
        const departments = await prisma.department.findMany({
            orderBy: { name: 'asc' },
        });

        res.json({
            success: true,
            data: departments,
        });
    } catch (error) {
        next(error);
    }
});

// GET /api/config/positions - Get positions
router.get('/positions', authenticate, async (req, res, next) => {
    try {
        const positions = await prisma.position.findMany({
            orderBy: { name: 'asc' },
        });

        res.json({
            success: true,
            data: positions,
        });
    } catch (error) {
        next(error);
    }
});

export default router;
