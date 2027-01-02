import { launch, openMap, PHONE, DESK, OUT } from "./lib.mjs";
const b = await launch();
const err = [];
async function run(name, opt, phone) {
  const c = await b.newContext(opt); const p = await c.newPage();
  p.on("pageerror", (e) => err.push(name + " " + e.message)); p.on("console", (m) => m.type() === "error" && err.push(name + " " + m.text().slice(0, 200)));
  const shot = (n) => p.screenshot({ path: `${OUT}/${name}-${n}.jpg`, type: "jpeg", quality: 70 });
  try {
    await openMap(p, phone); await p.waitForTimeout(2500); await shot("1-map");
    await p.getByRole("button", { name: "3D", exact: true }).click(); await p.waitForTimeout(6000); await shot("2-3d");
    await p.getByRole("button", { name: "2D", exact: true }).click(); await p.waitForTimeout(2500);
    await p.getByRole("button", { name: /Da Nang food trail/ }).click(); await p.waitForTimeout(2200); await shot("3-intro");
    await p.getByText(/Stop 1 of 5/).waitFor({ timeout: 30000 }); await p.waitForTimeout(4000); await shot("4-stop1");
    await p.getByText(/On the way to stop 3/).waitFor({ timeout: 60000 }); await p.waitForTimeout(3500); await shot("5-walk");
    await p.getByText(/Stop 3 of 5/).waitFor({ timeout: 60000 }); await p.waitForTimeout(4500); await shot("6-stop3");
  } catch (e) { err.push(name + " FAIL " + e.message.slice(0, 300)); await shot("x-fail"); }
  await c.close();
}
await Promise.all([run("phone", PHONE, true), run("desk", DESK, false)]);
console.log(err.join("\n") || "no errors");
await b.close();
