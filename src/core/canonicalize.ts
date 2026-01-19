import { TZ_ALIAS_MAP } from "../data/timezone-links";

export function canonicalizeTimezone(tz: string): string {
  return TZ_ALIAS_MAP[tz] ?? tz;
}
