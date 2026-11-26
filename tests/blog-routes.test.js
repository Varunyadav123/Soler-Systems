const test = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');

const ROOT = __dirname + '/..';
const PORT = 3210;

function waitForServer(url, timeoutMs = 15000) {
  const started = Date.now();
  return new Promise((resolve, reject) => {
    const attempt = () => {
      const req = require('node:http').get(url, (res) => {
        res.resume();
        resolve();
      });
      req.on('error', () => {
        if (Date.now() - started > timeoutMs) {
          reject(new Error('Server did not start in time'));
          return;
        }
        setTimeout(attempt, 250);
      });
    };
    attempt();
  });
}

function fetchText(url) {
  return new Promise((resolve, reject) => {
    const req = require('node:http').get(url, (res) => {
      let data = '';
      res.on('data', chunk => {
        data += chunk;
      });
      res.on('end', () => {
        resolve({ statusCode: res.statusCode, body: data });
      });
    });
    req.on('error', reject);
  });
}

test('blog index and post routes render real blog content', async () => {
  const proc = spawn(process.execPath, ['backend/server.js'], {
    cwd: ROOT,
    env: { ...process.env, PORT: String(PORT) },
    stdio: ['ignore', 'pipe', 'pipe']
  });

  try {
    await waitForServer(`http://localhost:${PORT}/`);

    const blogIndex = await fetchText(`http://localhost:${PORT}/blog`);
    assert.equal(blogIndex.statusCode, 200);
    assert.match(blogIndex.body, /Solar Tips|Blog/i);

    const blogPost = await fetchText(`http://localhost:${PORT}/blog/solar-installation-guide`);
    assert.equal(blogPost.statusCode, 200);
    assert.match(blogPost.body, /Solar Installation Guide/i);
  } finally {
    proc.kill('SIGTERM');
    await new Promise(resolve => setTimeout(resolve, 200));
  }
});
