import { envFlag, postToX, redactSecrets } from "./x-client.ts";

async function main(): Promise<void> {
  const text = (process.env.CUSTOM_TEXT || process.env.TWEET_TEXT || "").trim();
  if (!text) {
    console.error("❌ CUSTOM_TEXT is required for a custom X post");
    process.exit(1);
  }

  const imageRef = process.env.IMAGE || process.env.IMAGE_PATH || process.env.IMAGE_URL || "";
  await postToX({
    text,
    imageRef: imageRef || undefined,
    dryRun: envFlag("DRY_RUN"),
  });
}

main().catch((error) => {
  console.error(`❌ Custom X post failed: ${redactSecrets(error)}`);
  process.exit(1);
});
