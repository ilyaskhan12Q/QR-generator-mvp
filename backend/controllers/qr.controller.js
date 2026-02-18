import { QRService } from '../services/qr.service.js';
import { AppError } from '../middlewares/errorHandler.js';

const qrService = new QRService();

/**
 * Generate QR Code
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware
 */
export const generateQRCode = async (req, res, next) => {
  try {
    const { type, data, options } = req.body;

    // Validation
    if (!type || !data) {
      throw new AppError('Type and data are required', 400);
    }

    // Validate QR type
    const validTypes = ['url', 'text', 'wifi', 'vcard', 'email', 'sms', 'geo', 'event'];
    if (!validTypes.includes(type)) {
      throw new AppError(`Invalid QR type. Must be one of: ${validTypes.join(', ')}`, 400);
    }

    // Validate data based on type
    validateQRData(type, data);

    // Generate QR code
    const result = await qrService.generate(type, data, options);

    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Validate QR data based on type
 * @param {string} type - QR code type
 * @param {Object} data - QR code data
 */
const validateQRData = (type, data) => {
  switch (type) {
    case 'url':
      if (!data.url) {
        throw new AppError('URL is required', 400);
      }
      // Basic URL validation
      try {
        new URL(data.url);
      } catch {
        throw new AppError('Invalid URL format', 400);
      }
      break;

    case 'text':
      if (!data.text) {
        throw new AppError('Text is required', 400);
      }
      if (data.text.length > 1000) {
        throw new AppError('Text must be less than 1000 characters', 400);
      }
      break;

    case 'wifi':
      if (!data.ssid) {
        throw new AppError('WiFi SSID is required', 400);
      }
      if (!data.encryption || !['WPA', 'WEP', 'nopass'].includes(data.encryption)) {
        throw new AppError('Invalid WiFi encryption type', 400);
      }
      break;

    case 'vcard':
      if (!data.firstName && !data.lastName) {
        throw new AppError('At least first name or last name is required for vCard', 400);
      }
      break;

    case 'email':
      if (!data.email) {
        throw new AppError('Email address is required', 400);
      }
      // Basic email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        throw new AppError('Invalid email format', 400);
      }
      break;

    case 'sms':
      if (!data.phone) {
        throw new AppError('Phone number is required for SMS', 400);
      }
      break;

    case 'geo':
      if (!data.latitude || !data.longitude) {
        throw new AppError('Latitude and longitude are required for geo location', 400);
      }
      if (Math.abs(data.latitude) > 90 || Math.abs(data.longitude) > 180) {
        throw new AppError('Invalid coordinates', 400);
      }
      break;

    case 'event':
      if (!data.title || !data.startDate) {
        throw new AppError('Event title and start date are required', 400);
      }
      break;

    default:
      break;
  }
};
