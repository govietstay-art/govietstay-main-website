"use client";
import { reviews } from "../social/ReviewWidgets";

// Same four Google reviews and screenshot links as the live Ba Na Hills page.
export default function BBaNaReviews() {
  return (
    <section className="part" id="reviews">
      <p className="eyebrow">Verified guest experiences</p>
      <h2 className="title">What travelers say about GoVietStay</h2>
      <p>Real Google reviews from guests, with their original screenshots available for verification.</p>
      <div className="rv">
        {reviews.map((r) => (
          <div className="card" key={r.image}>
            <div aria-label="5 stars">★★★★★</div>
            <blockquote>&ldquo;{r.quote}&rdquo;</blockquote>
            <p className="caption">{r.detail}</p>
            <b>{r.name}</b> · <a className="go" href={r.image} target="_blank" rel="noreferrer">View original</a>
          </div>
        ))}
      </div>
      <p><a className="go" href="https://maps.app.goo.gl/znWBmL8zPKEJqnoW6?g_st=ic" target="_blank" rel="noreferrer">See all Google reviews ↗</a></p>
    </section>
  );
}
