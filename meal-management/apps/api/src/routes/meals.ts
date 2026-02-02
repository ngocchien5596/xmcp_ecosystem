import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

// Placeholder routes - will be implemented in Sprint 3
router.get('/', authenticate, authorize('ADMIN_KITCHEN', 'ADMIN_SYSTEM'), (req, res) => {
    res.json({ success: true, message: 'Meals list - Coming soon' });
});

router.post('/', authenticate, authorize('ADMIN_KITCHEN'), (req, res) => {
    res.json({ success: true, message: 'Create meal - Coming soon' });
});

router.get('/:id', authenticate, authorize('ADMIN_KITCHEN', 'ADMIN_SYSTEM'), (req, res) => {
    res.json({ success: true, message: 'Meal detail - Coming soon' });
});

router.post('/:id/start', authenticate, authorize('ADMIN_KITCHEN'), (req, res) => {
    res.json({ success: true, message: 'Start meal - Coming soon' });
});

router.post('/:id/end', authenticate, authorize('ADMIN_KITCHEN'), (req, res) => {
    res.json({ success: true, message: 'End meal - Coming soon' });
});

export default router;
