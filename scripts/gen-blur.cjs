// Regenerates the blur placeholder for the hero portrait and writes it into profile.ts.
const sharp = require("sharp");
const fs = require("fs");

(async () => {
  const buf = await sharp("public/assets/fahim.jpg")
    .resize(20, 27, { fit: "cover" })
    .blur(1)
    .jpeg({ quality: 55 })
    .toBuffer();
  const url = "data:image/jpeg;base64," + buf.toString("base64");
  const file = "src/content/profile.ts";
  let s = fs.readFileSync(file, "utf8");
  s = s.replace(/blurDataURL:\s*"data:image[^"]*"/, () => `blurDataURL:\n      "${url}"`);
  fs.writeFileSync(file, s);
  const meta = await sharp("public/assets/fahim.jpg").metadata();
  console.log(`portrait ${meta.width}x${meta.height}, blur length ${url.length}`);
})();
