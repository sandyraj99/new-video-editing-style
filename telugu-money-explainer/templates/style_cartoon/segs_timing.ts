import "@vibecodeapp/proxy";
import { transcribeTelugu } from "./common.ts";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
const b = [0, 2.31, 7.7, 10.1, 12.1, 16.0, 18.6, 20.0, 22.95, 24.6, 26.85, 27.4, 28.65, 31.1, 33.95, 38.1, 41.4, 44.55, 48.8, 53.0, 55.3, 57.9, 62.05, 64.55, 71.07];
const out = await Promise.all(b.slice(0, -1).map(async (s, i) => {
  const f = `/tmp/sg${i}.wav`; spawnSync("ffmpeg", ["-nostdin","-loglevel","error","-y","-ss",String(s),"-to",String(b[i+1]),"-i","/home/user/media/short/vo.wav","-ar","16000","-ac","1",f]);
  return `${s.toFixed(2)}-${b[i+1].toFixed(2)} ${await transcribeTelugu(new Uint8Array(readFileSync(f)), "a.wav")}`;
}));
console.log(out.join("\n"));
