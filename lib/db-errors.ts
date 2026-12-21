const UNIQUE_VIOLATION = "23505";

function hasCode(value: unknown): boolean {
  return (
    typeof value === "object" &&
    value !== null &&
    (value as { code?: unknown }).code === UNIQUE_VIOLATION
  );
}

export function isUniqueViolation(error: unknown): boolean {
  return hasCode(error) || hasCode((error as { cause?: unknown } | null)?.cause);
}
