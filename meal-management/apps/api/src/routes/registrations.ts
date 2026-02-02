import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';

const router = Router();

// Placeholder routes - will be implemented in Sprint 2
router.get('/calendar/:year/:month', authenticate, (req, res) => {
    res.json({ success: true, message: 'Calendar - Coming soon' });
});

router.post('/', authenticate, (req, res) => {
    res.json({ success: true, message: 'Register meal - Coming soon' });
});

router.delete('/:id', authenticate, (req, res) => {
    res.json({ success: true, message: 'Cancel registration - Coming soon' });
});

router.post('/preset', authenticate, (req, res) => {
    res.json({ success: true, message: 'Apply preset - Coming soon' });
});

export default router;
