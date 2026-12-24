import { services } from "../../lib/homeServices";

// The practical services list from the live homepage (lib/homeServices.ts), in design B cards.
export default function BServices() {
  return (
    <div className="svcs">
      <p className="ey">Practical services from our Da Nang team</p>
      <div className="svcg">
        {services.map((s) => (
          <article className="card svc" key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
            <p className="svp">{s.price}</p>
            <ul>{s.details.map((x) => <li key={x}>{x}</li>)}</ul>
            <p className="svb"><b>Best for:</b> {s.bestFor.join(", ")}</p>
            <p className="src">{s.note}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
