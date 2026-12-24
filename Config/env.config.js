//import "dotenv/config";
import fs from "fs";
import path from "path";

const ENV_NAME = process.env.ENV || "qa";
/*- process.env → accesses environment variables.
- .ENV → accesses the environment variable named ENV.
- ENV_NAME → stores its value.*/

function LoadEnvFile() {
  const filePath = path.join(
    process.cwd(),
    "Config",
    "environment",
    `${ENV_NAME}.json`,
  );
  //filepath is variable.   path.join() join folders and file name into one path
  //process.cwd()   current working directory.
  //config , environment = folder name
  //`${ENV_NAME}.json  = dynamically provides json file name .

  // If that file exists, read + parse it; otherwise return {} (safe fallback)
  return fs.existsSync(filePath)
    ? JSON.parse(fs.readFileSync(filePath, "utf8"))
    : {};
  //fs.existsSync(filePath) : Check if the file exists at the specified filePath.
  //JSON.parse(...) : Parse the JSON string into a JavaScript object.
  //fs.readFileSync(filePath, 'utf8') : Read the contents of the file synchronously.
}

const fileConfig = LoadEnvFile(); //store the returned object from LoadEnvFile() into fileConfig variable
const fileCreditials = fileConfig.credentials || {}; //store the credentials property from fileConfig into fileCreditials variable, or an empty object if it doesn't exist.

const env = {
  name: fileConfig.name || ENV_NAME,
  baseUrl:
    fileConfig.baseUrl || process.env.BASE_URL || "https://www.saucedemo.com/",
  username: {
    standard: fileCreditials.username?.standard || "standard_user",
    locked: fileCreditials.username?.locked || "locked_out_user",
  },
  password: fileCreditials.password || process.env.password || "secret_sauce",
  timeout: {
    test: 60000,
    expect: 10000,
    action: 5000,
    navigation: 30000,
  },
  headless: process.env.headless === "true" || false,
};

export { env };
