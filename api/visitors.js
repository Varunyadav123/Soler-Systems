const { trackVisitor } = require('../backend/visitor-counter');

module.exports = async function handler(request, response) {
    response.setHeader('Cache-Control', 'no-store');

    if (request.method === 'OPTIONS') {
        response.status(204).end();
        return;
    }

    if (request.method !== 'POST') {
        response.setHeader('Allow', 'POST, OPTIONS');
        response.status(405).json({ error: 'Method not allowed.' });
        return;
    }

    try {
        const counts = await trackVisitor(request.body || {});
        response.status(200).json(counts);
    } catch (error) {
        response.status(error.statusCode || 502).json({ error: error.message || 'Visitor counter unavailable.' });
    }
};