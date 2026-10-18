import type { Metadata } from "next";
import { Closing, Havana, PageHead } from "../components/SiteSections";
import { CommunityGallery } from "../components/CommunityGallery";

export const metadata: Metadata = {
  title: "Community",
  description:
    "Photos and stories from the GrooveFit community, plus our sister school Paso a Paso in Havana.",
};

export default function CommunityPage() {
  return (
    <>
      <PageHead
        kicker="Community"
        title={
          <>
            We love our GrooveFit <em>community.</em>
          </>
        }
        text="Years of classes, workshops, stages, and trips, and friendships that started on the dance floor."
        tone="pink"
      />
      <CommunityGallery />
      <section className="stories" id="stories">
        <div className="shell">
          <h2 data-reveal="">
            In their <em>words.</em>
          </h2>
          <div className="story-grid">
            <blockquote className="story story-0" data-reveal="">
              <p>
                Jannelle Cortes is hands down the best Zumba and dance fitness
                teacher I have ever taken class with. Her moves and music never
                disappoint. She has something for everyone, whether you are an
                absolute beginner or accomplished dancer.
              </p>
              <p>
                The GrooveFit community is strong and supportive and I can
                honestly say that the majority of the female friends I have made
                as an adult were through Jannelle’s classes.
              </p>
              <footer>Alejandra Villadiego</footer>
            </blockquote>
            <blockquote className="story story-1" data-reveal="">
              <p>
                I danced with Jannelle for 10 years and thoroughly enjoyed every
                minute of it. From belly dance to zumba to latin dancing,
                Jannelle brings an energy and focus that cannot be beat. She
                even choreographed my wedding dances.
              </p>
              <footer>Melissa Amernick</footer>
            </blockquote>
            <blockquote className="story story-2" data-reveal="">
              <p>
                I’ve danced with Jannelle and GrooveFit since 2008 and have
                traveled to Egypt, Morocco, Jamaica and Cuba with Groove Trips.
                There will always be a remarkable and heartfelt adventure to
                have.
              </p>
              <footer>Andriette Holmes</footer>
            </blockquote>
            <blockquote className="story story-3" data-reveal="">
              <p>
                GrooveFit is transformative. Jannelle has brought me so much joy
                with her passion for dance and vibrant classes. I have built
                confidence, strength, and a community thanks to Jannelle!
              </p>
              <footer>GrooveFit community member</footer>
            </blockquote>
          </div>
        </div>
      </section>
      <Havana />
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
