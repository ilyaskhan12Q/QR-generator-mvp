import QRCode from 'qrcode';
import { AppError } from '../middlewares/errorHandler.js';

export class QRService {
  /**
   * Generate QR code based on type and data
   * @param {string} type - QR code type
   * @param {Object} data - QR code data
   * @param {Object} options - QR code options
   * @returns {Object} Generated QR code
   */
  async generate(type, data, options = {}) {
    try {
      // Build QR content string based on type
      const qrContent = this.buildQRContent(type, data);

      // Configure QR code options
      const qrOptions = this.buildQROptions(options);

      // Generate QR code
      const qrCode = await QRCode.toDataURL(qrContent, qrOptions);

      return {
        qrCode,
        type,
        format: 'png',
        size: qrOptions.width,
        errorCorrectionLevel: qrOptions.errorCorrectionLevel
      };
    } catch (error) {
      throw new AppError(`Failed to generate QR code: ${error.message}`, 500);
    }
  }

  /**
   * Build QR content string based on type
   * @param {string} type - QR code type
   * @param {Object} data - QR code data
   * @returns {string} QR content string
   */
  buildQRContent(type, data) {
    switch (type) {
      case 'url':
        return data.url;

      case 'text':
        return data.text;

      case 'wifi':
        // WiFi QR format: WIFI:T:WPA;S:mynetwork;P:mypassword;;
        return `WIFI:T:${data.encryption};S:${data.ssid};P:${data.password || ''};;`;

      case 'vcard':
        // vCard format
        return this.buildVCard(data);

      case 'email':
        // mailto:email@example.com?subject=Subject&body=Body
        const subject = data.subject ? `?subject=${encodeURIComponent(data.subject)}` : '';
        const body = data.body ? `${subject ? '&' : '?'}body=${encodeURIComponent(data.body)}` : '';
        return `mailto:${data.email}${subject}${body}`;

      case 'sms':
        // sms:+1234567890?body=Message
        const message = data.message ? `?body=${encodeURIComponent(data.message)}` : '';
        return `sms:${data.phone}${message}`;

      case 'geo':
        // geo:latitude,longitude
        return `geo:${data.latitude},${data.longitude}`;

      case 'event':
        // iCalendar format
        return this.buildEvent(data);

      default:
        throw new AppError(`Unsupported QR type: ${type}`, 400);
    }
  }

  /**
   * Build vCard content
   * @param {Object} data - vCard data
   * @returns {string} vCard string
   */
  buildVCard(data) {
    const lines = ['BEGIN:VCARD', 'VERSION:3.0'];

    // Name
    const firstName = data.firstName || '';
    const lastName = data.lastName || '';
    lines.push(`FN:${firstName} ${lastName}`.trim());
    lines.push(`N:${lastName};${firstName};;;`);

    // Organization
    if (data.organization) {
      lines.push(`ORG:${data.organization}`);
    }

    // Title
    if (data.title) {
      lines.push(`TITLE:${data.title}`);
    }

    // Phone
    if (data.phone) {
      lines.push(`TEL;TYPE=CELL:${data.phone}`);
    }

    // Email
    if (data.email) {
      lines.push(`EMAIL:${data.email}`);
    }

    // Website
    if (data.website) {
      lines.push(`URL:${data.website}`);
    }

    // Address
    if (data.address) {
      lines.push(`ADR:;;${data.address};;;`);
    }

    lines.push('END:VCARD');
    return lines.join('\n');
  }

  /**
   * Build iCalendar event
   * @param {Object} data - Event data
   * @returns {string} iCalendar string
   */
  buildEvent(data) {
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'BEGIN:VEVENT'];

    // Title
    lines.push(`SUMMARY:${data.title}`);

    // Start date
    const startDate = new Date(data.startDate).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    lines.push(`DTSTART:${startDate}`);

    // End date
    if (data.endDate) {
      const endDate = new Date(data.endDate).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
      lines.push(`DTEND:${endDate}`);
    }

    // Description
    if (data.description) {
      lines.push(`DESCRIPTION:${data.description}`);
    }

    // Location
    if (data.location) {
      lines.push(`LOCATION:${data.location}`);
    }

    lines.push('END:VEVENT', 'END:VCALENDAR');
    return lines.join('\n');
  }

  /**
   * Build QR code options
   * @param {Object} options - User-provided options
   * @returns {Object} QR code options
   */
  buildQROptions(options) {
    return {
      width: Math.min(Math.max(options.size || 300, 100), 2000), // Clamp between 100-2000
      margin: options.margin || 4,
      color: {
        dark: options.fgColor || '#000000',
        light: options.bgColor || '#FFFFFF'
      },
      errorCorrectionLevel: this.validateErrorCorrectionLevel(options.errorCorrectionLevel)
    };
  }

  /**
   * Validate error correction level
   * @param {string} level - Error correction level
   * @returns {string} Valid error correction level
   */
  validateErrorCorrectionLevel(level) {
    const validLevels = ['L', 'M', 'Q', 'H'];
    return validLevels.includes(level) ? level : 'M';
  }
}
