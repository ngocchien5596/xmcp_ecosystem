import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

// Placeholder routes - will be implemented in Sprint 5
router.get('/', authenticate, authorize('ADMIN_KITCHEN', 'ADMIN_SYSTEM', 'HR'), (req, res) => {
    res.json({ success: true, message: 'Reports - Coming soon' });
});

router.get('/export', authenticate, authorize('ADMIN_KITCHEN', 'ADMIN_SYSTEM', 'HR'), (req, res) => {
    res.json({ success: true, message: 'Export Excel - Coming soon' });
});

export default router;
