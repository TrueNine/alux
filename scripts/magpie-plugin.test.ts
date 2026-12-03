import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const repositoryRoot = resolve(import.meta.dirname, '..');
const packageJson = JSON.parse(await readFile(resolve(repositoryRoot, 'package.json'), 'utf8'));

describe('Magpie plugin metadata', () => {
  it('registers the gateway middleware and existing tool server', async () => {
    expect(packageJson.keywords).toContain('magpie-plugin');
    expect(packageJson.magpie.middleware).toBe('./.magpie-plugin/alux.middleware.js');
    expect(packageJson.exports['./server']).toBe('./.opencode-plugin/index.ts');

    await expect(readFile(resolve(repositoryRoot, packageJson.magpie.middleware), 'utf8')).resolves.toContain('onRequest');
    await expect(readFile(resolve(repositoryRoot, packageJson.exports['./server']), 'utf8')).resolves.toContain('loadMcpServers');
  });

  it('keeps instruction injection opt-in and supports scoped matching', () => {
    expect(packageJson.magpie.options.enabled).toBe(true);
    expect(packageJson.magpie.options.inject_instructions).toBe(false);
    expect(packageJson.magpie.options.models).toEqual(['*']);
    expect(packageJson.magpie.options.agents).toEqual([]);
  });

  it('describes the Magpie middleware in package metadata', () => {
    expect(packageJson.magpie.summary.en).toContain('middleware');
    expect(packageJson.magpie.summary.en).toContain('Magpie');
  });
});
