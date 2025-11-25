// backend/services/otpService.js
/**
 * OTP service:
 * - If TWILIO keys are present, uses Twilio Verify service.
 * - Otherwise falls back to an in-memory OTP store (demo mode).
 *
 * Exports:
 *   sendOtp(phone) -> { ok:true, mode:'twilio'|'demo', sid?:..., otp?:... }
 *   verifyOtp(phone, code) -> { ok:true } or throw / return { ok:false, ... }
 *
 * NOTE (demo): in-memory store will be reset on server restart.
 */

const crypto = require('crypto');

const TWILIO_SID = process.env.TWILIO_ACCOUNT_SID;
const TWILIO_TOKEN = process.env.TWILIO_AUTH_TOKEN;
const TWILIO_SERVICE_SID = process.env.TWILIO_SERVICE_SID;

let twilioClient = null;
if (TWILIO_SID && TWILIO_TOKEN) {
  try {
    twilioClient = require('twilio')(TWILIO_SID, TWILIO_TOKEN);
  } catch (e) {
    console.warn('[OTP] Twilio package not installed or failed to load');
    twilioClient = null;
  }
}

// Demo in-memory OTP store: { phone: { code, expiresAt } }
const otpStore = new Map();
const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes

function generateOtp() {
  // 6-digit numeric OTP
  return ('' + Math.floor(100000 + Math.random() * 900000));
}

async function sendOtp(phone) {
  if (!phone) throw new Error('Phone is required');

  if (twilioClient && TWILIO_SERVICE_SID) {
    // Use Twilio Verify
    const res = await twilioClient.verify.services(TWILIO_SERVICE_SID)
      .verifications.create({ to: phone, channel: 'sms' });
    return { ok: true, mode: 'twilio', sid: res.sid };
  }

  // Demo fallback
  const code = generateOtp();
  const expiresAt = Date.now() + OTP_TTL_MS;
  otpStore.set(phone, { code, expiresAt });
  // log to console so developer can see (in production remove this)
  console.log(`[OTP DEMO] OTP for ${phone} is ${code} (expires in 5m)`);
  return { ok: true, mode: 'demo', otp: code, expiresAt };
}

async function verifyOtp(phone, code) {
  if (!phone || !code) return { ok: false, error: 'Missing phone or code' };

  if (twilioClient && TWILIO_SERVICE_SID) {
    // verify via Twilio
    const check = await twilioClient.verify.services(TWILIO_SERVICE_SID)
      .verificationChecks.create({ to: phone, code });
    if (check && check.status === 'approved') return { ok: true };
    return { ok: false, error: 'Invalid code' };
  }

  // demo verification
  const entry = otpStore.get(phone);
  if (!entry) return { ok: false, error: 'No OTP sent to this number' };
  if (Date.now() > entry.expiresAt) {
    otpStore.delete(phone);
    return { ok: false, error: 'OTP expired' };
  }
  if (entry.code !== String(code)) return { ok: false, error: 'Invalid OTP' };
  // success: clear it
  otpStore.delete(phone);
  return { ok: true };
}

module.exports = { sendOtp, verifyOtp, _otpStore: otpStore };
