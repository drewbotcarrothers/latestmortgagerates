import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));

const deployWorkflows = [
  ".github/workflows/ci-cd.yml",
  ".github/workflows/scrape-and-deploy.yml",
];

function read(rel: string) {
  return readFileSync(join(root, rel), "utf8");
}

describe("Hostinger deploys use explicit FTPS", () => {
  for (const file of deployWorkflows) {
    it(`${file} uploads with protocol ftps on port 21`, () => {
      const text = read(file);
      const deployBlocks = text.split("SamKirkland/FTP-Deploy-Action");
      assert.ok(
        deployBlocks.length > 1,
        `${file} should use FTP-Deploy-Action`,
      );

      for (const block of deployBlocks.slice(1)) {
        const step = block.slice(0, 600);
        assert.match(step, /protocol:\s*ftps\b/);
        assert.match(step, /port:\s*21\b/);
        assert.match(step, /security:\s*loose\b/);
        assert.match(step, /secrets\.SFTP_HOST/);
        assert.match(step, /secrets\.SFTP_USERNAME/);
        assert.match(step, /secrets\.SFTP_PASSWORD/);
        assert.doesNotMatch(step, /protocol:\s*ftp\s*$/m);
        assert.doesNotMatch(step, /protocol:\s*ftps-legacy\b/);
        assert.doesNotMatch(step, /protocol:\s*sftp\b/);
      }
    });
  }

  it("scrape-and-deploy retries with the same FTPS settings", () => {
    const text = read(".github/workflows/scrape-and-deploy.yml");
    const attempts = [...text.matchAll(/protocol:\s*(\S+)/g)].map((m) => m[1]);
    assert.deepEqual(attempts, ["ftps", "ftps"]);
  });
});
