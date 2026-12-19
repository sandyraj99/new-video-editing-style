import { chromium } from "/usr/local/lib/node_modules/playwright/index.mjs";
import { spawn } from "node:child_process";
const [file, out, dur = "15", nw = "2"] = process.argv.slice(2);
const FPS = 30, total = Math.round(+dur * FPS), N = +nw, per = Math.ceil(total / N);
const br = await chromium.launch({ args: ["--allow-file-access-from-files"] });
const parts = await Promise.all([...Array(N)].map(async (_, k) => {
  const s = k * per, e = Math.min(total, s + per), f = `${out}.part${k}.mp4`;
  const p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto("file://" + file); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(800);
  const ff = spawn("ffmpeg", ["-nostdin","-loglevel","error","-y","-f","image2pipe","-framerate",String(FPS),"-c:v","mjpeg","-i","-","-c:v","libx264","-preset","medium","-crf","16","-pix_fmt","yuv420p",f], { stdio: ["pipe","inherit","inherit"] });
  for (let i = s; i < e; i++) { await p.evaluate(t => window.at(t), i / FPS); const b = await p.screenshot({ type: "jpeg", quality: 93 }); if (!ff.stdin.write(b)) await new Promise(r => ff.stdin.once("drain", r)); }
  ff.stdin.end(); await new Promise(r => ff.on("close", r)); return f;
}));
await br.close(); console.log(parts.join("\n"));
