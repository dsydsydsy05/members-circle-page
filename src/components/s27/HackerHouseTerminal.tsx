import { LightPage } from "@/components/light/LightSite";
import { HackerHouseIntroduction } from "./HackerHouseIntroduction";
import { HackerHouseApplication } from "./HackerHouseApplication";
import { HackerHouseTour } from "./HackerHouseTour";

export function HackerHouseTerminal() {
  return (
    <LightPage className="s27-reveal-page hh-page">
      <main>
        <HackerHouseTour />
        <div className="hh-snow">
          <HackerHouseIntroduction />
          <HackerHouseApplication />
        </div>
      </main>
      <a className="hh-floating-apply" href="#hh-application">Apply <span aria-hidden="true">↗</span></a>
    </LightPage>
  );
}
