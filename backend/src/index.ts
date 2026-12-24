import { fileURLToPath } from "node:url";
import { createApp } from "./app.js";
import { config, readFacebookConfig } from "./config.js";
import { createGraphClient } from "./facebook/graph.js";
import { createFacebookService } from "./facebook/service.js";
import { createFileStore } from "./facebook/store.js";
import type { FeedState, SavedToken } from "./facebook/types.js";
import { sendEmail } from "./mailer.js";

const dataFile = (name: string): string => fileURLToPath(new URL(`../data/${name}`, import.meta.url));

const facebookConfig = readFacebookConfig();
const facebook =
  facebookConfig &&
  createFacebookService({
    initialToken: facebookConfig.initialToken,
    graph: createGraphClient(facebookConfig),
    tokenStore: createFileStore<SavedToken>(dataFile("facebook-token.json")),
    feedStore: createFileStore<FeedState>(dataFile("facebook-feed.json")),
    sendAlert: (message) =>
      sendEmail({
        to: config.alertEmail,
        subject: "Beds 4 Less: Facebook token needs attention",
        text: `${message}\n\nThe server tries again once a day. Setup steps are in the project README.`,
      }),
  });

if (facebook) facebook.start();
else console.log("Facebook feed is off: Meta credentials are not set.");

createApp(facebook ? facebook.getFeed : async () => null).listen(config.port, () => {
  console.log(`Server running on port ${config.port}`);
});
