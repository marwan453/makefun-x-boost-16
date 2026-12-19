// Make.fun X-boost entry: boost-x-daily-20261219-2000
// Validates POSTS.json (4 unique quote posts by the same handle,
// consistent details when present), copies it to the output directory
// (CLI argument or ./out), and verifies the copy byte-for-byte.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here: string = dirname(fileURLToPath(import.meta.url));
const sourcePath: string = join(here, "POSTS.json");
const outDir: string = resolve(process.argv[2] ?? join(here, "out"));
const EXPECTED_HANDLE = "bangdemarwan12";
const EXPECTED_COUNT = 4;

interface PostDetail {
  url: string;
  pool: string;
  topic: string;
}

interface PostsFile {
  posts: string[];
  details?: PostDetail[];
}

function fail(message: string): never {
  throw new Error(`POSTS.json: ${message}`);
}

const sourceBytes: Buffer = readFileSync(sourcePath);
let data: PostsFile;
try {
  data = JSON.parse(sourceBytes.toString("utf8")) as PostsFile;
} catch {
  fail("file is not valid JSON");
}

if (!Array.isArray(data.posts)) {
  fail("posts must be an array");
}
if (data.posts.length !== EXPECTED_COUNT) {
  fail(`posts must contain exactly ${EXPECTED_COUNT} URLs, got ${data.posts.length}`);
}

// Duplicate check: every quote URL (and its status id) must be unique.
const seenUrls = new Set<string>();
const seenStatusIds = new Set<string>();
for (const post of data.posts) {
  if (typeof post !== "string" || post.trim() !== post || post.length === 0) {
    fail(`invalid post URL: ${String(post)}`);
  }
  if (seenUrls.has(post)) {
    fail(`duplicate post URL: ${post}`);
  }
  seenUrls.add(post);

  let parsed: URL;
  try {
    parsed = new URL(post);
  } catch {
    fail(`post is not a valid URL: ${post}`);
  }
  if (parsed.protocol !== "https:" || parsed.hostname !== "x.com") {
    fail(`post URL must be https://x.com/... : ${post}`);
  }
  const match = /^\/([^/]+)\/status\/(\d+)$/.exec(parsed.pathname);
  if (!match) {
    fail(`post URL must look like https://x.com/<handle>/status/<id> : ${post}`);
  }
  const [, handle, statusId] = match;
  // Same-handle check: all four quotes must come from the entrant's account.
  if (handle !== EXPECTED_HANDLE) {
    fail(`post handle must be @${EXPECTED_HANDLE}, got @${handle} : ${post}`);
  }
  if (seenStatusIds.has(statusId)) {
    fail(`duplicate status id: ${statusId}`);
  }
  seenStatusIds.add(statusId);
  if (parsed.search !== "" || parsed.hash !== "") {
    fail(`post URL must not carry a query string or fragment: ${post}`);
  }
}

// Details, when present, must line up 1:1 with posts.
if (data.details !== undefined) {
  if (!Array.isArray(data.details) || data.details.length !== data.posts.length) {
    fail("details must be an array with one entry per post");
  }
  data.details.forEach((detail, index) => {
    if (detail.url !== data.posts[index]) {
      fail(`details[${index}].url does not match posts[${index}]`);
    }
    if (typeof detail.pool !== "string" || !/^\d+$/.test(detail.pool)) {
      fail(`details[${index}].pool must be a numeric pool post id`);
    }
    if (typeof detail.topic !== "string" || detail.topic.trim().length === 0) {
      fail(`details[${index}].topic must be a non-empty string`);
    }
  });
  const pools = new Set(data.details.map((detail) => detail.pool));
  if (pools.size !== data.details.length) {
    fail("details pool ids must be unique");
  }
}

mkdirSync(outDir, { recursive: true });
const destPath: string = join(outDir, "POSTS.json");
copyFileSync(sourcePath, destPath);

// Byte-for-byte verification of the copy against the source.
const destBytes: Buffer = readFileSync(destPath);
if (destBytes.length !== sourceBytes.length || !destBytes.equals(sourceBytes)) {
  throw new Error(`Copy verification failed: ${destPath} differs from ${sourcePath}`);
}

console.log(`OK: validated ${data.posts.length} unique posts by @${EXPECTED_HANDLE}`);
console.log(`Copied POSTS.json to ${destPath} (${destBytes.length} bytes, byte-for-byte identical)`);
