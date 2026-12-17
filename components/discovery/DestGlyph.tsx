// Own identity mark per destination: simple geometric glyphs, 24x24, drawn for GoVietStay.
const P: Record<string, string> = {
  hanoi: "M3 20h18M5 20v-6h14v6M7 14l5-6 5 6M12 8V4", // pagoda
  "ha-long": "M2 19h20M4 19l3-9 3 9M9 19l4-12 4 12M16 19l3-6 2 6", // karst
  "phong-nha": "M3 20c0-8 4-13 9-13s9 5 9 13M8 20c0-4 2-6 4-6s4 2 4 6", // cave
  hue: "M3 20h18M4 20v-8h16v8M4 12l8-6 8 6M10 20v-4h4v4", // citadel
  "chan-may": "M3 16l2 4h14l2-4zM7 16V9h8v7M11 9V5", // ship
  "da-nang": "M2 17c4-8 16-8 20 0M2 17h20M6 13v4M12 11v6M18 13v4", // bridge
  "ba-na-hills": "M2 19c4-3 8-3 10 0M12 19c3-3 7-3 10 0M7 12c1-3 3-3 5-1M14 12l3 2", // golden bridge hands
  "hoi-an": "M12 3v3M8 8c0-2 2-2 4-2s4 0 4 2v7c0 2-2 3-4 3s-4-1-4-3zM12 18v3", // lantern
  "nha-trang": "M2 15c3-4 5 4 8 0s5 4 8 0 3 0 4-2M2 20c3-4 5 4 8 0s5 4 8 0 3 0 4-2", // waves
  "mui-ne": "M2 20c4-9 8-9 10-3 2-9 6-9 10 3M6 6a3 3 0 106 0", // dune + sun
  "ho-tram": "M12 20V9M12 9c-2-3-5-3-7-1M12 9c2-3 5-3 7-1M12 9c-1-3 0-5 2-6M3 20h18", // palm
  "phu-my": "M3 20h18M6 20V8h6v12M6 8l8-3M14 5v8M10 14h8v6", // port crane
  "long-thanh": "M3 13l18-7-5 14-4-5-4 3 1-5z", // plane
  saigon: "M12 3v4M9 7h6l1 13H8zM9 12h6M9 16h6", // tower
  "phu-quoc": "M4 18c2-3 6-4 8-4s6 1 8 4M12 5v4M6 8l2 2M18 8l-2 2M3 21h18", // island sun
};
export default function DestGlyph({ id, size = 18 }: { id: string; size?: number }) {
  const d = P[id] ?? "M12 4l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6L7.1 19.2l.9-5.5-4-3.9 5.5-.8z";
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={d} />
    </svg>
  );
}
