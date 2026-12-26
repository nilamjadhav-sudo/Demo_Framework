import fs from "fs";
import path from "path";

export function readJSON(filename) {
  const filePath = path.join(process.cwd(), "Test_Data", filename);
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}
