import "@vibecodeapp/proxy";
// usage: bun nb3edit.ts <in.png> <out.png> <aspect|-> <transparent 0|1> <prompt>
const [inp, out, aspect, tr, prompt] = process.argv.slice(2);
const data = Buffer.from(await Bun.file(inp).arrayBuffer()).toString("base64");
const ic: any = { imageSize: "2K", ...(tr === "1" ? { background: "TRANSPARENT" } : {}) }; if (aspect !== "-") ic.aspectRatio = aspect;
const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-nano-banana-3:generateContent", {
  method: "POST", headers: { "x-goog-api-key": process.env.GOOGLE_API_KEY!, "Content-Type": "application/json" },
  body: JSON.stringify({ contents: [{ parts: [{ text: prompt }, { inlineData: { mimeType: "image/png", data } }] }], generationConfig: { responseModalities: ["IMAGE"], imageConfig: ic } }),
});
const j: any = await r.json();
const p = (j.candidates?.[0]?.content?.parts ?? []).find((x: any) => x.inlineData && !x.thought);
if (!p) { console.error(JSON.stringify(j).slice(0, 500)); process.exit(1); }
await Bun.write(out, Buffer.from(p.inlineData.data, "base64")); console.log("ok", out);
