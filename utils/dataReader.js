import { logger } from "./logger";
import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "Test_Data");
logger.info(DATA_DIR);

function readJson(filename) {
  const filePath = path.join(DATA_DIR, filename);
  if (!fs.existsSync(filePath)) {
    throw new Error(`test Data File is not exsit: ${filePath}`);
  }

  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

export { readJson };
