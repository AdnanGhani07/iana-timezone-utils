export function isDST(timezone: string, date: Date = new Date()): boolean {
  const jan = new Date(date.getFullYear(), 0, 1);
  const jul = new Date(date.getFullYear(), 6, 1);

  const janOffset = offset(timezone, jan);
  const julOffset = offset(timezone, jul);

  return Math.min(janOffset, julOffset) !== offset(timezone, date);
}

function offset(tz: string, date: Date): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    timeZoneName: "shortOffset",
  }).formatToParts(date);

  const tzPart = parts.find((p) => p.type === "timeZoneName")?.value ?? "UTC";
  const match = tzPart.match(/GMT([+-]\d+)/);
  return match ? Number(match[1]) * 60 : 0;
}
