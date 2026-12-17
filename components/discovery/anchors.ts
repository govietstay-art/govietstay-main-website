// Schematic anchors for the Signature Atlas, in @svg-maps/vietnam viewBox units (812x873).
// DESIGN PLACEMENT ONLY: where a badge sits on the drawing, never a geographic claim.
// Real coordinates live in the data layer (Destination.centre) and need a source.
export type Anchor = { x: number; y: number; lx: number; ly: number; side: "l" | "r" };

export const ATLAS_ANCHORS: Record<string, Anchor> = {
  hanoi: { x: 182, y: 134, lx: 150, ly: 112, side: "l" },
  "ha-long": { x: 262, y: 120, lx: 300, ly: 96, side: "r" },
  "phong-nha": { x: 210, y: 330, lx: 330, ly: 318, side: "r" },
  hue: { x: 288, y: 384, lx: 352, ly: 360, side: "r" },
  "chan-may": { x: 308, y: 398, lx: 352, ly: 384, side: "r" },
  "da-nang": { x: 314, y: 408, lx: 352, ly: 408, side: "r" },
  "ba-na-hills": { x: 296, y: 418, lx: 352, ly: 432, side: "r" },
  "hoi-an": { x: 326, y: 436, lx: 352, ly: 456, side: "r" },
  "nha-trang": { x: 372, y: 602, lx: 400, ly: 602, side: "r" },
  "mui-ne": { x: 340, y: 672, lx: 400, ly: 648, side: "r" },
  "ho-tram": { x: 272, y: 742, lx: 330, ly: 764, side: "r" },
  "phu-my": { x: 256, y: 716, lx: 330, ly: 724, side: "r" },
  "long-thanh": { x: 262, y: 668, lx: 330, ly: 684, side: "r" },
  saigon: { x: 232, y: 692, lx: 150, ly: 670, side: "l" },
  "phu-quoc": { x: 118, y: 724, lx: 130, ly: 790, side: "l" },
};
export const ATLAS_VIEWBOX = "20 50 470 820";
