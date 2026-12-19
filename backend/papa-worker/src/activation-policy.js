// Politique de préautorisation, sans accès direct à Firebase ni aux données utilisateur.
// Ne jamais exposer la liste des invités au navigateur.
export function normalizeEmail(value) {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  return email;
}
export function validPortalId(value) {
  return typeof value === "string" && /^[a-z][a-z0-9-]{1,39}$/.test(value);
}
export function evaluateInvitation({ email, portal, invitation }) {
  const normalized = normalizeEmail(email);
  if (!normalized || !validPortalId(portal)) return { allowed: false, reason: "invalid_input" };
  if (!invitation || invitation.portal !== portal || normalizeEmail(invitation.email) !== normalized || invitation.active !== true)
    return { allowed: false, reason: "not_invited" };
  if (invitation.expiresAt && (!Number.isFinite(Date.parse(invitation.expiresAt)) || Date.parse(invitation.expiresAt) <= Date.now()))
    return { allowed: false, reason: "expired" };
  return { allowed: true, role: invitation.role === "contributor" ? "contributor" : null };
}
