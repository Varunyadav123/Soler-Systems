const test = require('node:test');
const assert = require('node:assert/strict');
const { trackVisitor } = require('../backend/visitor-counter');
const visitorsHandler = require('../api/visitors');

const visitorId = '0d29e850-2453-4a22-871a-2916294a8c42';
const sessionId = '2ebca5a2-e647-4816-b405-ecc9e219a2f2';

test('visitor tracker calls the Supabase RPC and returns its counts', async () => {
    let call;
    const counts = await trackVisitor({ visitorId, sessionId, countVisit: true }, {
        url: 'https://solar-test.supabase.co/',
        anonKey: 'public-anon-key',
        fetchImpl: async (url, options) => {
            call = { url, options };
            return { ok: true, json: async () => ({ total_visits: 42, online_now: 3 }) };
        }
    });

    assert.deepEqual(counts, { totalVisits: 42, onlineNow: 3 });
    assert.equal(call.url, 'https://solar-test.supabase.co/rest/v1/rpc/track_site_visit');
    assert.deepEqual(JSON.parse(call.options.body), {
        p_visitor_id: visitorId,
        p_session_id: sessionId,
        p_count_visit: true
    });
    assert.equal(call.options.headers.apikey, 'public-anon-key');
});

test('visitor tracker rejects invalid IDs and missing Supabase configuration', async () => {
    await assert.rejects(trackVisitor({ visitorId: 'invalid', sessionId }), { statusCode: 400 });
    await assert.rejects(trackVisitor({ visitorId, sessionId }, {
        url: '',
        anonKey: '',
        fetchImpl: async () => { throw new Error('fetch must not run'); }
    }), { statusCode: 503 });
});

test('Vercel visitor endpoint validates methods and returns counter data', async () => {
    const headers = {};
    const result = {};
    const response = {
        setHeader: (name, value) => { headers[name] = value; },
        status(code) { result.statusCode = code; return this; },
        json(body) { result.body = body; return this; },
        end() { result.ended = true; return this; }
    };

    await visitorsHandler({ method: 'GET' }, response);
    assert.equal(result.statusCode, 405);
    assert.equal(headers.Allow, 'POST, OPTIONS');

    process.env.SUPABASE_URL = 'https://solar-test.supabase.co';
    process.env.SUPABASE_ANON_KEY = 'public-anon-key';
    const originalFetch = globalThis.fetch;
    globalThis.fetch = async () => ({ ok: true, json: async () => ({ total_visits: 9, online_now: 2 }) });
    try {
        await visitorsHandler({ method: 'POST', body: { visitorId, sessionId } }, response);
    } finally {
        globalThis.fetch = originalFetch;
        delete process.env.SUPABASE_URL;
        delete process.env.SUPABASE_ANON_KEY;
    }

    assert.equal(result.statusCode, 200);
    assert.deepEqual(result.body, { totalVisits: 9, onlineNow: 2 });
    assert.equal(headers['Cache-Control'], 'no-store');
});