import type { Metadata } from "next";
import { Closing, TeamList, PageHead } from "../components/SiteSections";

export const metadata: Metadata = {
  title: "Our team",
  description: "Meet founder Jannelle Cortes and the GrooveFit wellness team.",
};

export default function OurPeoplePage() {
  return (
    <>
      <PageHead
        kicker="Our team"
        title={
          <>
            The people who keep the <em>beat.</em>
          </>
        }
        text="GrooveFit brings together dance, yoga, social work, and wellness education. Here’s who’s behind it."
        tone="sun"
      />
      <TeamList />
      <Closing
        title={
          <>
            Your spot on the <em>floor</em> is waiting.
          </>
        }
        text="Tell Jannelle what you’re looking for, a class for you or a program for your people, and she’ll get back to you with what’s running."
      />
    </>
  );
}
