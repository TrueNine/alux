<!-- BEGIN:.magpie-plugin/AGENTS.md -->

# .magpie-plugin/AGENTS.md

## Magpie Plugin Layout

- Magpie discovers plugins through the GitHub repository's `magpie-plugin` topic. This topic is repository metadata; plugin source files do not have to live at the repository root.
- Keep the middleware source and build configuration in this directory: `alux.middleware.ts` and `tsdown.config.ts`.
- Keep the root `package.json` `magpie.middleware` value set to `./.magpie-plugin/alux.middleware.js` and aligned with the build output.
- Run `bun run build:magpie-middleware` from the repository root to compile the TypeScript middleware into JavaScript and declaration files in this directory.
- `.gitignore` ignores build outputs by default. When middleware source is staged, the Lefthook pre-commit hook builds the outputs and force-stages them. A build failure or simultaneous staged and unstaged source changes blocks the commit. GitHub installation requires the JavaScript output to be present in the commit.

<!-- END:.magpie-plugin/AGENTS.md -->
