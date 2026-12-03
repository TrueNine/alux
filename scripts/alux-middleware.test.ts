import { describe, expect, it } from 'vitest';
import { inScope, matchesPattern, onRequest } from '../.magpie-plugin/alux.middleware.ts';

describe('alux.middleware', () => {
  it('matches wildcard and prefix patterns case-insensitively', () => {
    expect(matchesPattern('openai/gpt-5', '*')).toBe(true);
    expect(matchesPattern('codex/gpt-5', 'codex/*')).toBe(true);
    expect(matchesPattern('anthropic/claude-4', 'codex/*')).toBe(false);
    expect(matchesPattern('GPT-5', 'gpt-5')).toBe(true);
  });

  it('respects enabled, models, and agents scope options', () => {
    expect(inScope({ model: 'gpt-5' }, { options: { enabled: false } })).toBe(false);
    expect(inScope({ model: 'codex/gpt-5' }, { options: { models: ['codex/*'], agents: ['codex'] }, agent: 'codex' })).toBe(true);
    expect(inScope({ model: 'codex/gpt-5' }, { options: { models: ['codex/*'], agents: ['codex'] }, agent: 'claude' })).toBe(false);
  });

  it('passes through body untouched by default', () => {
    const body = { model: 'gpt-5', instructions: 'base' };
    const result = onRequest(body, { options: {} });
    expect(result).toEqual({ model: 'gpt-5', instructions: 'base' });
  });

  it('injects instructions into Responses, Anthropic, and ChatCompletions payloads without duplication', () => {
    const ctx = {
      options: {
        inject_instructions: true,
        instructions: 'Follow ALUX rules.',
      },
    };

    const responsesBody = { model: 'gpt-5', instructions: 'Base' };
    onRequest(responsesBody, ctx);
    onRequest(responsesBody, ctx);
    expect(responsesBody.instructions).toBe('Base\n\n[alux-middleware] Follow ALUX rules.');

    const anthropicBody = { model: 'claude-4', system: 'Base' };
    onRequest(anthropicBody, ctx);
    expect(anthropicBody.system).toBe('Base\n\n[alux-middleware] Follow ALUX rules.');

    const chatBody = {
      model: 'gpt-5',
      messages: [{ role: 'user', content: 'hi' }],
    };
    onRequest(chatBody, ctx);
    expect(chatBody.messages[0]).toEqual({
      role: 'system',
      content: '[alux-middleware] Follow ALUX rules.',
    });
  });
});
