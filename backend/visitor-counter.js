const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

async function trackVisitor(payload, options = {}) {
    const visitorId = payload?.visitorId;
    const sessionId = payload?.sessionId;
    const countVisit = payload?.countVisit === true;

    if (!UUID_PATTERN.test(visitorId || '') || !UUID_PATTERN.test(sessionId || '')) {
        const error = new Error('Valid visitor and session IDs are required.');
        error.statusCode = 400;
        throw error;
    }

    const baseUrl = (options.url ?? process.env.SUPABASE_URL ?? '').trim().replace(/\/$/, '');
    const anonKey = (options.anonKey ?? process.env.SUPABASE_ANON_KEY ?? '').trim();
    if (!baseUrl || !anonKey) {
        const error = new Error('Visitor counter is not configured.');
        error.statusCode = 503;
        throw error;
    }

    const fetchImpl = options.fetchImpl || globalThis.fetch;
    const response = await fetchImpl(`${baseUrl}/rest/v1/rpc/track_site_visit`, {
        method: 'POST',
        headers: {
            apikey: anonKey,
            Authorization: `Bearer ${anonKey}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            p_visitor_id: visitorId,
            p_session_id: sessionId,
            p_count_visit: countVisit
        })
    });

    if (!response.ok) {
        const error = new Error('Visitor counter could not be updated.');
        error.statusCode = 502;
        throw error;
    }

    const result = await response.json();
    const totalVisits = Number(result?.total_visits);
    const onlineNow = Number(result?.online_now);
    if (!Number.isSafeInteger(totalVisits) || !Number.isSafeInteger(onlineNow) || totalVisits < 0 || onlineNow < 0) {
        const error = new Error('Visitor counter returned invalid data.');
        error.statusCode = 502;
        throw error;
    }

    return { totalVisits, onlineNow };
}

module.exports = { trackVisitor };