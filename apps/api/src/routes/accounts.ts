import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

// Placeholder routes - will be implemented in Sprint 1
router.get('/', authenticate, authorize('ADMIN_SYSTEM'), (req, res) => {
    res.json({ success: true, message: 'Accounts list - Coming soon' });
});

router.post('/', authenticate, authorize('ADMIN_SYSTEM'), (req, res) => {
    res.json({ success: true, message: 'Create account - Coming soon' });
});

router.post('/import', authenticate, authorize('ADMIN_SYSTEM'), (req, res) => {
    res.json({ success: true, message: 'Import accounts - Coming soon' });
});

export default router;
