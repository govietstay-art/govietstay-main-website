// Records the real page, frame by frame: the page clock is stepped 1/24 s per frame, so a machine without a
// graphics card still gives every frame the app would draw. Nothing is redrawn or edited afterwards.
import { execFileSync } from "node:child_process"; import { mkdirSync } from "node:fs";
import { launch, openMap, PHONE, DESK, OUT } from "./lib.mjs";
const phone = process.argv[2] === "phone"; const FPS = 24; const MAX = phone ? 30 : 24;
const city = phone ? /Da Nang food trail/ : /Hoi An food trail/;
const b = await launch(); const c = await b.newContext(phone ? { ...PHONE, deviceScaleFactor: 1.5 } : { viewport: { width: 1280, height: 800 } });
// 1. warm the tile cache by letting the trail run once
const w = await c.newPage(); await openMap(w, phone); await w.getByRole("button", { name: city }).click(); await w.getByText(phone ? /Stop 3 of 5/ : /Stop 4 of 5/).waitFor({ timeout: 90000 }); await w.close();
// 2. record
const p = await c.newPage(); await p.clock.install(); await openMap(p, phone); await p.waitForTimeout(2500);
const cdp = await c.newCDPSession(p); await cdp.send("Animation.enable");
await p.clock.pauseAt(new Date(Date.now() + 5000)); await cdp.send("Animation.setPlaybackRate", { playbackRate: 0.12 });
mkdirSync("/tmp/f", { recursive: true }); const started = Date.now(); let n = 0;
for (; n < MAX * FPS && Date.now() - started < 600000; n++) {
  if (n === FPS) await p.getByRole("button", { name: city }).dispatchEvent("click");
  await p.clock.fastForward(1000 / FPS); await p.screenshot({ path: `/tmp/f/${String(n).padStart(4, "0")}.jpg`, type: "jpeg", quality: 88 });
}
console.log("frames", n, "seconds to record", Math.round((Date.now() - started) / 1000)); await b.close();
execFileSync("ffmpeg", ["-v", "error", "-y", "-framerate", String(FPS), "-i", "/tmp/f/%04d.jpg", "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2", "-c:v", "libx264", "-crf", "24", "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart", `${OUT}/food-journey-${phone ? "phone" : "desktop"}.mp4`]);
