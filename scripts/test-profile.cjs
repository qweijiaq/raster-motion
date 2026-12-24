const assert = require("node:assert");
const { execFileSync } = require("node:child_process");

// Restrict inspection to this runner's children. Other tests can use Chrome concurrently.
module.exports = function verifyTemporaryProfile() {
  if (process.platform !== "darwin") return;
  const children = execFileSync("pgrep", ["-P", String(process.pid)], {
    encoding: "utf8",
  })
    .trim()
    .split(/\s+/);
  const line = execFileSync(
    "ps",
    ["-ww", "-p", children.join(","), "-o", "command="],
    { encoding: "utf8" },
  )
    .split("\n")
    .find(
      (l) =>
        l.includes("/Google Chrome --") &&
        l.includes("--remote-debugging-pipe"),
    );
  assert(line, "Expected Playwright Chrome child process");
  const args = line.split(/\s+/);
  for (const flag of [
    "--use-mock-keychain",
    "--no-first-run",
    "--no-default-browser-check",
  ]) {
    assert(args.includes(flag), "Missing " + flag);
  }
  const dir = line.match(/--user-data-dir=(\S+)/)?.[1];
  assert(
    dir?.includes("/playwright_chromiumdev_profile-"),
    "Expected temporary Chrome profile",
  );
  console.log(dir, "isolated profile and startup flags OK");
  return dir;
};
