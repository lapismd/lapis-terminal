export const expectedPolicy = {
  schemaVersion: 2,
  kind: "workspace-dependency-intake",
  repository: "lapismd/lapis-terminal",
  slot: "framework-registry",
  dependencies: ["@lapismd/design-core", "@lapismd/spec-validator"],
  manifests: ["package.json"],
  chapters: [
    "spec/src/current/governance.md",
    "spec/src/current/contracts/release.md",
  ],
  lockClosure: "registry-transitives",
};
