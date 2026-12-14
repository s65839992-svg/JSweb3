import { normalizePhone } from './phone.mjs';

const telegramPattern = /^@[A-Za-z0-9_]{5,32}$/;
const emailPattern = /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/;

export function validateBriefContact(fields) {
  const { phone = '', region, telegram = '', email = '' } = fields;
  if (typeof phone !== 'string') return { error: 'badPhone' };
  if (typeof telegram !== 'string') return { error: 'badTelegram' };
  if (typeof email !== 'string') return { error: 'badEmail' };

  const mobile = phone.trim();
  const handle = telegram;
  const address = email.trim();
  if (!mobile && !handle && !address) return { error: 'missingContact' };

  const normalizedPhone = mobile ? normalizePhone(mobile, region) : '';
  if (mobile && !normalizedPhone) return { error: 'badPhone' };
  if (handle && !telegramPattern.test(handle)) return { error: 'badTelegram' };
  if (address && (address.length > 254 || address.indexOf('@') > 64 || !emailPattern.test(address))) {
    return { error: 'badEmail' };
  }

  return { phone: normalizedPhone, telegram: handle, email: address };
}
