import { env } from "../../Config/env.config.js";
const scenarioEnv = {
  ...env,
  users: {
    standard: env.username?.standard,
  },
};
export { scenarioEnv as env };
export default scenarioEnv;
