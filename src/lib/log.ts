/**
 * Minimal structured logger. Vercel captures stdout/stderr as runtime logs, so JSON lines are searchable there.
 * Never pass secrets or full message bodies / email addresses in `meta`.
 */
type Level = "info" | "warn" | "error";

export function log(
  level: Level,
  event: string,
  meta: Record<string, unknown> = {}
) {
  const line = JSON.stringify({
    ts: new Date().toISOString(),
    level,
    event,
    ...meta,
  });
  if (level === "error") console.error(line);
  else if (level === "warn") console.warn(line);
  else console.log(line);
}
