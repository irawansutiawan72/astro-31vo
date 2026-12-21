import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

export function getPublicFeatureImagePaths(publicDir) {
  const featureImageDir = path.join(publicDir, "fitur");
  if (!existsSync(featureImageDir)) return [];

  return readdirSync(featureImageDir, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => `/fitur/${entry.name}`);
}
