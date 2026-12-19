import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';

const repositoryRoot = fileURLToPath(new URL('../', import.meta.url));

type McpConfiguration = {
  mcpServers?: Record<string, unknown>;
  mcp?: { servers?: Record<string, unknown> };
};

const platformManifests = [
  { platform: 'Claude Code', manifest: '.claude-plugin/plugin.json', relativeToManifest: false },
  { platform: 'Codex', manifest: '.codex-plugin/plugin.json', relativeToManifest: false },
  { platform: 'ZCode', manifest: '.zcode-plugin/plugin.json', relativeToManifest: false },
  { platform: 'Grok Build', manifest: '.grok-plugin/plugin.json', relativeToManifest: false },
  { platform: 'CodeBuddy Code', manifest: '.codebuddy-plugin/plugin.json', relativeToManifest: false },
  { platform: 'Qoder', manifest: '.qoder-plugin/plugin.json', relativeToManifest: false },
  { platform: 'GitHub Copilot CLI', manifest: '.copilot-plugin/plugin.json', relativeToManifest: true },
] as const;

describe('empty MCP placeholders', () => {
  test.each(platformManifests)('$platform keeps an empty MCP catalog', async ({ manifest, relativeToManifest }) => {
    const manifestPath = resolve(repositoryRoot, manifest);
    const plugin = JSON.parse(await readFile(manifestPath, 'utf8')) as { mcpServers?: string };
    expect(plugin.mcpServers, `${manifest} must declare mcpServers`).toBeTruthy();

    const configurationPath = resolve(relativeToManifest ? dirname(manifestPath) : repositoryRoot, plugin.mcpServers ?? '');
    const configuration = JSON.parse(await readFile(configurationPath, 'utf8')) as McpConfiguration;
    expect(configuration.mcpServers ?? configuration.mcp?.servers).toEqual({});
  });

  test('Kimi Code embeds the empty MCP placeholder inline', async () => {
    const manifest = JSON.parse(await readFile(resolve(repositoryRoot, '.kimi-plugin', 'plugin.json'), 'utf8')) as {
      mcpServers?: Record<string, unknown>;
    };
    const canonical = JSON.parse(await readFile(resolve(repositoryRoot, 'mcps', '.mcp.kimi.json'), 'utf8')) as McpConfiguration;
    expect(manifest.mcpServers).toEqual(canonical.mcpServers);
    expect(manifest.mcpServers).toEqual({});
  });

  test('Cursor auto-discovers the empty root MCP placeholder', async () => {
    const configuration = JSON.parse(await readFile(resolve(repositoryRoot, 'mcp.json'), 'utf8')) as McpConfiguration;
    expect(configuration.mcpServers).toEqual({});
  });
});
