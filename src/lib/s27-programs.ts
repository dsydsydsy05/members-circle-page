// Fields marked "To be announced" are not confirmed yet; replace them here and both pages update.
export const S27_PROGRAMS = {
  hackerHouse: {
    title: "S27 Hacker House",
    opensAt: "2026-12-01T00:00:00+08:00",
    openingLabel: "December 1, 2026",
    openingStamp: "2026-12-01 00:00 CST",
    closingLabel: "March 15, 2027",
    location: "Newton, MA, minutes from Boston",
    programDates: "12 months, starting May 2027",
    category: "Hacker House",
    description: "A one-year live-in residency for 7–9 hand-picked founders in Newton, just outside Boston. Starting May 2027.",
    detail: "Live with the founders who take building as seriously as you do.",
    path: "/hacker-house",
  },
  dali: {
    title: "The Room Dali Hacker House",
    opensAt: "2027-02-01T00:00:00+08:00",
    openingLabel: "February 1, 2027",
    openingStamp: "2027-02-01 00:00 CST",
    closingLabel: "June 15, 2027",
    location: "Dali, Yunnan, China",
    programDates: "July 1–15, 2027 (15 days)",
    category: "Dali · 15 days",
    description: "15 days. 10 founders. One of the most beautiful places in China.",
    detail:
      "A two-week digital nomad residency in Dali, Yunnan, for founders from around the world. July 1–15, 2027.",
    path: "/dali",
  },
} as const;

export function countdownParts(opensAt: string, now: number) {
  const total = Math.max(0, Math.floor((Date.parse(opensAt) - now) / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    reached: now >= Date.parse(opensAt),
  };
}
