// One-off: generate a tiny avatar JPEG for the sign-up photo injection.
const sharp = require("./temp-decoder/node_modules/sharp")
const fs = require("fs")

sharp({
  create: { width: 200, height: 200, channels: 3, background: { r: 30, g: 90, b: 255 } },
})
  .jpeg({ quality: 75 })
  .toFile("temp-avatar.jpg")
  .then(() => console.log("avatar bytes:", fs.statSync("temp-avatar.jpg").size))
