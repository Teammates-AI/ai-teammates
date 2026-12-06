#!/usr/bin/env node
/**
 * Zero-dependency public verifier for Teammates.ai's 6 agent-readiness checks.
 * Uses only unauthenticated public HTTP GET requests (no credentials, no private APIs).
 *
 * Usage:
 *   node scripts/verify_agent_readiness.mjs
 *   node scripts/verify_agent_readiness.mjs --json
 */

const JSON_MODE = process.argv.includes('--json');

const USER_AGENT =
  'Mozilla/5.0 (compatible; TeammatesPublicReadinessVerifier/1.0; +https://teammates.ai/benchmarks)';

const CHECKS = [
  {
    id: 'aiCrawlersAllowed',
    label: 'AI crawlers allowed in robots.txt',
    url: 'https://teammates.ai/robots.txt',
    verify: (status, body) =>
      status === 200 &&
      /Allow:\s*\/llms\.txt/i.test(body) &&
      !/User-agent:\s*(?:GPTBot|ClaudeBot|PerplexityBot|OAI-SearchBot)\s*\n\s*Disallow:\s*\/\s*$/im.test(
        body,
      ),
  },
  {
    id: 'llmsTxt',
    label: 'Public /llms.txt agent index',
    url: 'https://teammates.ai/llms.txt',
    verify: (status, body) =>
      status === 200 && body.length > 500 && /teammates\.ai/i.test(body),
  },
  {
    id: 'markdownDocs',
    label: 'Clean Markdown mirror (/pricing/llms.md & /install)',
    url: 'https://teammates.ai/pricing/llms.md',
    verify: (status, body) =>
      status === 200 && body.length > 300 && !/<html\b/i.test(body.slice(0, 200)),
  },
  {
    id: 'publicOpenApi',
    label: 'Public OpenAPI 3.1 specification',
    url: 'https://api-hq.teammates.ai/.well-known/openapi.json',
    verify: (status, body) => {
      if (status !== 200) return false;
      try {
        const parsed = JSON.parse(body);
        return Boolean(parsed && typeof parsed.openapi === 'string' && parsed.paths);
      } catch {
        return false;
      }
    },
  },
  {
    id: 'mcpOauthDiscovery',
    label: 'OAuth 2.1 Protected Resource MCP discovery',
    url: 'https://api-hq.teammates.ai/.well-known/oauth-protected-resource/mcp',
    verify: (status, body) => {
      if (status !== 200) return false;
      try {
        const parsed = JSON.parse(body);
        return Boolean(
          parsed &&
            typeof parsed.resource === 'string' &&
            Array.isArray(parsed.authorization_servers) &&
            parsed.authorization_servers.length > 0,
        );
      } catch {
        return false;
      }
    },
  },
  {
    id: 'selfServePublicPricing',
    label: 'Open benchmarks JSON & transparent self-serve pricing',
    url: 'https://teammates.ai/api/benchmarks.json',
    verify: (status, body) => {
      if (status !== 200) return false;
      try {
        const parsed = JSON.parse(body);
        return Boolean(
          parsed &&
            Array.isArray(parsed.categories) &&
            parsed.categories.length >= 5,
        );
      } catch {
        return false;
      }
    },
  },
];

async function runCheck(check) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(check.url, {
      method: 'GET',
      headers: { 'User-Agent': USER_AGENT, Accept: '*/*' },
      signal: controller.signal,
    });
    const body = await res.text();
    const passed = Boolean(check.verify(res.status, body));
    return {
      id: check.id,
      label: check.label,
      url: check.url,
      status: res.status,
      passed,
    };
  } catch (err) {
    return {
      id: check.id,
      label: check.label,
      url: check.url,
      status: 0,
      passed: false,
      error: err instanceof Error ? err.message : String(err),
    };
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const results = await Promise.all(CHECKS.map(runCheck));
  const passedCount = results.filter((r) => r.passed).length;
  const summary = {
    verifiedAtUtc: new Date().toISOString(),
    score: `${passedCount}/${results.length}`,
    allPassed: passedCount === results.length,
    checks: results,
  };

  if (JSON_MODE) {
    console.log(JSON.stringify(summary, null, 2));
  } else {
    console.log(`Teammates.ai Public Agent-Readiness Verification (${summary.score})`);
    for (const r of results) {
      const tag = r.passed ? 'PASS' : 'FAIL';
      console.log(`  [${tag}] ${r.id} (${r.status}) -> ${r.url}`);
    }
  }

  if (!summary.allPassed) {
    process.exitCode = 1;
  }
}

main();
