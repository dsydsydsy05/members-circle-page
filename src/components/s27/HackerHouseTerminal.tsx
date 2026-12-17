import { LightPage } from "@/components/light/LightSite";
import { S27_PROGRAMS } from "@/lib/s27-programs";
import { pad, useCountdown } from "./use-countdown";
import { HackerHouseIntroduction } from "./HackerHouseIntroduction";
import { HackerHouseApplication } from "./HackerHouseApplication";
import { HouseScene } from "./HackerHouseScene";

const program = S27_PROGRAMS.hackerHouse;

export function HackerHouseTerminal() {
  const parts = useCountdown(program.opensAt);
  const countdown = parts
    ? parts.reached
      ? "Open now"
      : `${parts.days}d ${pad(parts.hours)}:${pad(parts.minutes)}:${pad(parts.seconds)}`
    : "--d --:--:--";
  const rows: [string, string][] = [
    ["where", program.location],
    ["when", program.programDates],
    ["closes", program.closingLabel],
  ];

  return (
    <LightPage className="s27-reveal-page hh-page">
      <main>
        <HouseScene />
        <section className="hh-details" aria-label="Application details">
          <dl className="hh-details__inner">
            <div className="hh-details__open">
              <dt>applications open</dt>
              <dd>
                <span>{program.openingStamp}</span>
                <span className="hh-details__count" role="timer" aria-label="Time until applications open">
                  {countdown}
                </span>
              </dd>
            </div>
            {rows.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <HackerHouseIntroduction />
        <HackerHouseApplication />
      </main>
    </LightPage>
  );
}
