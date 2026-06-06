export default function maskEmail(email = '') {
  if (typeof email !== 'string' || email.length === 0) return '';

  const [localPart, domain] = email.split('@');
  if (!domain) return email;

  const visibleStart = 2;
  const visibleEnd = 2;
  if (localPart.length <= visibleStart + visibleEnd) {
    const visible = localPart.slice(0, 1);
    const masked = '*'.repeat(Math.max(0, localPart.length - 1));
    return `${visible}${masked}@${domain}`;
  }

  const start = localPart.slice(0, visibleStart);
  const end = localPart.slice(-visibleEnd);
  const masked = '*'.repeat(Math.max(0, localPart.length - visibleStart - visibleEnd));
  return `${start}${masked}${end}@${domain}`;
}
