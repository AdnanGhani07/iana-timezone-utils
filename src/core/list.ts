import { CANONICAL_TIMEZONES } from "../data/timezone-links";

export function listCanonicalTimezones(): string[] {
  return CANONICAL_TIMEZONES.map((tz) => tz.name);
}
