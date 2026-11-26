export const SUPERUSER_EMAIL = (
  process.env.SUPERUSER_EMAIL || 'nandhakumarid023@gmail.com'
).trim().toLowerCase();

export function isSuperuserEmail(email?: string | null) {
  return Boolean(email) && email!.trim().toLowerCase() === SUPERUSER_EMAIL;
}
