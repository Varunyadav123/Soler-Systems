const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const root = __dirname + '/..';

test('frontend API does not hardcode production backend URLs', () => {
  const apiScript = fs.readFileSync(root + '/frontend/api.js', 'utf8');
  assert.doesNotMatch(apiScript, /my-solar-services\.vercel\.app/);
  assert.match(apiScript, /window\.location\.origin|SOLAR_API_BASE_URL/i);
});
