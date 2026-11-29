import { execFileSync } from "node:child_process";

const productionRef = "refs/heads/main";
const fullSha = /^[0-9a-f]{40}$/;

function fail(reason) {
  console.error(`Production deployment stopped: ${reason}`);
  process.exit(1);
}

const deploymentSha = process.env.GITHUB_SHA;
if (!deploymentSha || !fullSha.test(deploymentSha)) {
  fail("GITHUB_SHA must be the full commit SHA for this run.");
}

let remote;
try {
  remote = execFileSync("git", ["ls-remote", "--exit-code", "--refs", "origin", productionRef], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    timeout: 15_000,
  });
} catch {
  fail(`could not read origin ${productionRef}.`);
}

const [remoteSha, remoteRef, extra] = remote.trim().split("\t");
if (!fullSha.test(remoteSha) || remoteRef !== productionRef || extra !== undefined) {
  fail(`origin did not return a valid SHA for ${productionRef}.`);
}
if (deploymentSha !== remoteSha) {
  fail(`this run is for ${deploymentSha}, while origin ${productionRef} is ${remoteSha}.`);
}

console.log(`Verified production commit ${deploymentSha} against origin ${productionRef}.`);
