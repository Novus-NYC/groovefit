import type { Metadata } from "next";
import {
  Closing,
  Ticker,
  ClassCard,
  PageHead,
} from "../components/SiteSections";
import { classes } from "../data";

export const metadata: Metadata = {
  title: "Classes",
  description:
    "GrooveFit Belly Dance and World Dance classes for all levels and ages. Ask about current times and locations.",
};

export default function ClassesPage() {
  return (
    <>
      <PageHead
        kicker="Classes"
        title={
          <>
            Find your <em>groove.</em>
          </>
        }
        text="Two signature classes, taught in person and online. Ask Jannelle what’s running right now and where."
        tone="pink"
      />
      <Ticker tone="plum" />
      <section className="classes-band">
        <div className="shell">
          <div className="class-grid">
            <ClassCard item={classes[0]} index={0} />
            <ClassCard item={classes[1]} index={1} />
          </div>
        </div>
      </section>
      <section className="statement" data-reveal="">
        <div className="shell narrow">
          <p className="kicker">Beyond the two classes</p>
          <h2>Styles we’ve taught</h2>
          <p className="lede">
            Popular styles like belly dance, Latin fusion, West African, samba,
            salsa, Zumba, and yoga are made accessible to people of all ages,
            fitness levels, and dance backgrounds. Our approach keeps movement
            safe while respecting the integrity of each genre.
          </p>
          <p className="note">
            Schedules, locations, and prices change, so we don’t list them here.
            Send a note and Jannelle will tell you what’s current.
          </p>
        </div>
      </section>
      <Closing
        title={
          <>
            Not sure which one? <em>Ask.</em>
          </>
        }
        text="Tell us a little about you and what you’d like to try. You’ll hear back about current classes, times, and places."
      />
    </>
  );
}
