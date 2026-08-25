/**
 * Shareable onboarding token generator and validator.
 */

export function generateShareToken(projectId?: string): string {
  const randomPart = Math.random().toString(36).substring(2, 10);
  const timePart = Date.now().toString(36).substring(4);
  return `prj_${randomPart}${timePart}`;
}

export function isValidShareToken(token: string): boolean {
  return typeof token === "string" && token.startsWith("prj_") && token.length >= 10;
}
