import fs from "node:fs";
import path from "node:path";

const template = fs.readFileSync(path.resolve("game-template.html"), "utf8");

function toDataUri(filePath) {
  const buf = fs.readFileSync(path.resolve(filePath));
  return `data:image/png;base64,${buf.toString("base64")}`;
}

const titleUri = toDataUri("src/assets/images/title.png");
const boardUri = toDataUri("src/assets/images/board.png");
const avatarUri = toDataUri("src/assets/images/avatar.png");

const output = template
  .replace("__TITLE_DATA_URI__", titleUri)
  .replace("__BOARD_DATA_URI__", boardUri)
  .replace("__AVATAR_DATA_URI__", avatarUri);

if (output.includes("__TITLE_DATA_URI__") || output.includes("__BOARD_DATA_URI__") || output.includes("__AVATAR_DATA_URI__")) {
  throw new Error("Unreplaced asset placeholder detected.");
}

fs.writeFileSync(path.resolve("index.html"), output, "utf8");
fs.mkdirSync(path.resolve("public"), { recursive: true });
fs.writeFileSync(path.resolve("public/snake-learning-game-latest-edition.html"), output, "utf8");

const bytes = Buffer.byteLength(output, "utf8");
console.log(`Built standalone HTML (${(bytes / 1024 / 1024).toFixed(2)} MB) -> index.html & public/snake-learning-game-latest-edition.html`);
