"use client";

import { useEffect, useState } from "react";

// Full guest gallery, as on the live homepage: the photo list comes from /api/happy-travelers,
// loaded only when the visitor opens it.
export default function BGuestGallery() {
  const [open, setOpen] = useState(false);
  const [photos, setPhotos] = useState<string[] | null>(null);
  const [cur, setCur] = useState<number | null>(null);
  useEffect(() => {
    if (!open || photos) return;
    let live = true;
    fetch("/api/happy-travelers")
      .then((r) => r.json())
      .then((files) => { if (live) setPhotos(Array.isArray(files) ? files.map((f: string) => `/happy-travelers/${f}`) : []); })
      .catch(() => { if (live) setPhotos([]); });
    return () => { live = false; };
  }, [open, photos]);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { if (cur !== null) setCur(null); else setOpen(false); }
      if (cur !== null && photos?.length) {
        if (e.key === "ArrowRight") setCur((cur + 1) % photos.length);
        if (e.key === "ArrowLeft") setCur((cur - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open, cur, photos]);
  const n = photos?.length ?? 0;
  return (
    <>
      <p className="gall"><button type="button" className="go" onClick={() => setOpen(true)}>See all guest photos →</button></p>
      {open ? (
        <div className="tkov" role="dialog" aria-modal="true" aria-label="Happy travelers gallery" onClick={() => { setCur(null); setOpen(false); }}>
          <div className="tkp wide" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="tkx" onClick={() => { setCur(null); setOpen(false); }} aria-label="Close gallery">×</button>
            <h3>Happy travelers</h3>
            {photos === null ? <p className="mut">Loading photos…</p> : n === 0 ? <p className="mut">Photos could not load. Please try again later.</p> : (
              <div className="gg">
                {photos.map((p, i) => (
                  <button type="button" key={p} onClick={() => setCur(i)} aria-label={`Open guest photo ${i + 1} of ${n}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p} alt="GoVietStay guests on a trip" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
            {cur !== null && photos ? (
              <div className="glb" onClick={() => setCur(null)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photos[cur]} alt="GoVietStay guests on a trip" onClick={(e) => e.stopPropagation()} />
                <div className="glc" onClick={(e) => e.stopPropagation()}>
                  <button type="button" onClick={() => setCur((cur - 1 + n) % n)} aria-label="Previous photo">‹</button>
                  <span>{cur + 1} / {n}</span>
                  <button type="button" onClick={() => setCur((cur + 1) % n)} aria-label="Next photo">›</button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
