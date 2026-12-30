import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every page is prerendered at build time. Serve those copies instead of re-rendering on each
// visit, which exceeded Cloudflare's CPU limit (error 1102). The copies are put in place by the
// `populateCache` step in `cf:deploy`. Pages only change on deploy (no revalidation).
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
