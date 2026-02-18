import express from 'express';
import { generateQRCode } from '../controllers/qr.controller.js';

const router = express.Router();

/**
 * @route   POST /api/qr/generate
 * @desc    Generate a QR code
 * @access  Public
 */
router.post('/generate', generateQRCode);

export default router;
