import { ActionLink } from "./components/Visuals";
export default function NotFound() {
  return (
    <section className="shell not-found">
      <p className="kicker">A little off beat</p>
      <h1>
        Let’s find your <em>way back.</em>
      </h1>
      <p className="lede">
        That page isn’t here. There’s still plenty of room to groove.
      </p>
      <div className="actions">
        <ActionLink className="btn btn-ink" href="/">
          Back to GrooveFit
        </ActionLink>
      </div>
    </section>
  );
}
