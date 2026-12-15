<!-- BEGIN:/AGENTS.md -->
# /AGENTS.md

this are repositoriy [alux github origin remote](https://github.com/TrueNine/alux.git)

- [OpenAI ChatGPT Codex plugin](https://developers.openai.com/learn/developers-codex-plugin)
- [GitHub Copilot custom instructions](https://docs.github.com/en/copilot/customizing-copilot/adding-repository-custom-instructions-for-github-copilot)
- [Claude Code plugin](https://code.claude.com/docs/en/plugins)
- [Cursor plugin](https://cursor.com/docs/plugins)
- [OpenCode plugin](https://opencode.ai/docs/plugins/)
- [Cline plugin](https://docs.cline.bot/customization/plugins)

## Conventions

- Keep `enabledPlugins` in global CodeBuddy settings (`~/.codebuddy/settings.json`), not in local `.codebuddy/`.
- Keep empty placeholder files in `mcp/` directories rather than deleting them.
- Extract Lefthook `pre-commit` logic from `lefthook.yml` into standalone scripts under `scripts/pre-commit/`.
- Tag and push on every release.
- Logo style: orange gradient (light top-left to deep bottom-right), transparent background, minimal geometric `Alux` mark (`l` tilted against `A` with a small tail).

<!-- END:/AGENTS.md -->
