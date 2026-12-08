import crypto from 'node:crypto';

function safeCompare(a, b) {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) {
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Protects admin-only project mutation endpoints without restricting public GET routes.
 */
export function requireAdminAuth(req, res, next) {
  const configuredKey = process.env.ADMIN_API_KEY;
  if (!configuredKey) {
    return res.status(503).json({
      success: false,
      message: 'Admin endpoint is disabled because ADMIN_API_KEY is not configured on the server.',
    });
  }

  const headerKey = req.get('x-admin-api-key');
  const authHeader = req.get('authorization');
  const bearerKey =
    authHeader && authHeader.toLowerCase().startsWith('bearer ')
      ? authHeader.slice(7).trim()
      : '';

  const providedKey = headerKey || bearerKey;
  if (!providedKey) {
    return res.status(401).json({
      success: false,
      message: 'Admin authentication required.',
    });
  }

  if (!safeCompare(providedKey, configuredKey)) {
    return res.status(403).json({
      success: false,
      message: 'Invalid admin credentials.',
    });
  }

  return next();
}
