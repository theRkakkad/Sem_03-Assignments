export interface AdminAuthResult {
  authorized: boolean;
  message?: string;
}

/**
 * Development-only placeholder server-side authorization helper.
 *
 * Limitations:
 * - Does not verify user sessions, JWTs, or database roles.
 * - Controlled strictly on the server via `process.env.ADMIN_ACCESS`
 *   (defaults to authorized unless `ADMIN_ACCESS=false` is set).
 * - Never relies on client-supplied flags or hidden UI controls.
 */
export async function requireAdmin(): Promise<AdminAuthResult> {
  const isAdminEnabled = process.env.ADMIN_ACCESS !== "false";

  if (!isAdminEnabled) {
    return {
      authorized: false,
      message: "Unauthorized: Admin access is required for this action.",
    };
  }

  return { authorized: true };
}
