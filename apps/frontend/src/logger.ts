import { createClientLogger } from "@mplb/fssstack-platform/logger/client";
import { env } from "./config";

export const logger = createClientLogger({
  source: { platform: "web", env: env.APP_ENV },
});
