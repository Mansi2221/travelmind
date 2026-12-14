export function assertNonEmpty(value: string, field: string): string {
  const trimmed = value.trim();
  if (!trimmed) throw new Error(`${field} must not be empty`);
  return trimmed;
}

export function isValidDateRange(start: Date, end: Date): boolean {
  return start < end && start >= new Date();
}
