import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";

// Pages revalidated after a payment (revalidatePath) are cached in R2.
export default defineCloudflareConfig({
  incrementalCache: r2IncrementalCache,
});
