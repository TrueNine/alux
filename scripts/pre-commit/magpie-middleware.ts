#!/usr/bin/env bun

const middlewarePath = '.magpie-plugin/alux.middleware';
const sourcePath = `${middlewarePath}.ts`;
const stagedChanges = Bun.spawnSync(['git', 'diff', '--cached', '--quiet', '--', sourcePath], { stdin: 'ignore', stdout: 'inherit', stderr: 'inherit' });

if (stagedChanges.exitCode === 0) process.exit(0);
if (stagedChanges.exitCode !== 1) process.exit(stagedChanges.exitCode);

const unstagedChanges = Bun.spawnSync(['git', 'diff', '--quiet', '--', sourcePath], { stdin: 'ignore', stdout: 'inherit', stderr: 'inherit' });

if (unstagedChanges.exitCode === 1) {
  console.error(`${sourcePath} has unstaged changes. Stage or stash them before committing.`);
  process.exit(1);
}
if (unstagedChanges.exitCode !== 0) process.exit(unstagedChanges.exitCode);

const build = Bun.spawnSync([process.execPath, 'run', 'build:magpie-middleware'], { stdin: 'ignore', stdout: 'inherit', stderr: 'inherit' });
if (build.exitCode !== 0) process.exit(build.exitCode);

const stage = Bun.spawnSync(['git', 'add', '-f', '--', `${middlewarePath}.js`, `${middlewarePath}.d.ts`], { stdin: 'ignore', stdout: 'inherit', stderr: 'inherit' });
process.exit(stage.exitCode);
