const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { blogPosts } = require('./blog-data');
const { trackVisitor } = require('./visitor-counter');

const PORT = Number(process.env.PORT) || 3000;
const ROOT = path.resolve(__dirname, '../frontend');
const DATA_DIR = path.join(__dirname, 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');

function sendJson(response, statusCode, payload) {
    response.writeHead(statusCode, {
        'Content-Type': 'application/json; charset=utf-8'
    });
    response.end(JSON.stringify(payload));
}

function readRequestBody(request) {
    return new Promise((resolve, reject) => {
        let body = '';
        let tooLarge = false;
        request.on('data', chunk => {
            if (tooLarge) return;
            body += chunk;
            if (body.length > 100_000) {
                tooLarge = true;
                request.resume();
                const error = new Error('Request body is too large');
                error.statusCode = 413;
                reject(error);
            }
        });
        request.on('end', () => resolve(body));
        request.on('error', reject);
    });
}

function saveEnquiry(enquiry) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    let enquiries = [];
    if (fs.existsSync(ENQUIRIES_FILE)) {
        try {
            enquiries = JSON.parse(fs.readFileSync(ENQUIRIES_FILE, 'utf8'));
        } catch {
            enquiries = [];
        }
    }
    enquiries.push(enquiry);
    fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(enquiries, null, 2));
}

function sanitizeText(value) {
    return typeof value === 'string' ? value.trim().slice(0, 500) : '';
}

function serveFile(response, filePath) {
    const extension = path.extname(filePath).toLowerCase();
    const contentTypes = {
        '.html': 'text/html; charset=utf-8',
        '.js': 'text/javascript; charset=utf-8',
        '.css': 'text/css; charset=utf-8',
        '.json': 'application/json; charset=utf-8',
        '.txt': 'text/plain; charset=utf-8',
        '.xml': 'application/xml; charset=utf-8',
        '.svg': 'image/svg+xml',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg',
        '.webp': 'image/webp',
        '.gif': 'image/gif',
        '.ico': 'image/x-icon'
    };

    response.writeHead(200, { 'Content-Type': contentTypes[extension] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(response);
}

function renderBlogPage(post = null) {
    const posts = blogPosts.map(item => `
        <article class="blog-card">
            <div class="blog-meta">${item.category} • ${item.date}</div>
            <h2><a href="/blog/${item.slug}">${item.title}</a></h2>
            <p>${item.summary}</p>
            <a class="blog-link" href="/blog/${item.slug}">Read more</a>
        </article>
    `).join('');

    if (!post) {
        return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Solar Tips Blog | My Solar Services</title>
  <style>
    body { font-family: Arial, sans-serif; background: #f4f7fb; color: #183155; margin: 0; }
    .wrap { max-width: 980px; margin: 0 auto; padding: 48px 20px 80px; }
    h1 { margin: 0 0 24px; font-size: 42px; }
    .blog-grid { display: grid; gap: 20px; }
    .blog-card { background: #fff; border-radius: 14px; padding: 24px; box-shadow: 0 10px 28px rgba(20, 41, 78, .08); }
    .blog-meta { color: #4b6a93; font-size: 13px; font-weight: 700; margin-bottom: 10px; }
    h2 { margin: 0 0 12px; font-size: 28px; }
    h2 a { color: #12376f; text-decoration: none; }
    p { margin: 0 0 16px; color: #374c6a; line-height: 1.7; }
    .blog-link { display: inline-block; background: #ffb703; color: #142b52; text-decoration: none; font-weight: 700; padding: 10px 18px; border-radius: 999px; }
    .back-link { display: inline-block; margin-bottom: 20px; color: #12376f; text-decoration: none; font-weight: 700; }
  </style>
</head>
<body>
  <div class="wrap">
    <a class="back-link" href="/">← Back to home</a>
    <h1>Solar Tips Blog</h1>
    <div class="blog-grid">${posts}</div>
  </div>
</body>
</html>`;
    }

    const sections = post.sections.map(section => `<p>${section}</p>`).join('');
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${post.title} | My Solar Services</title>
  <style>
    body { font-family: Arial, sans-serif; background: #f4f7fb; color: #183155; margin: 0; }
    .wrap { max-width: 820px; margin: 0 auto; padding: 48px 20px 80px; }
    .back-link { display: inline-block; margin-bottom: 20px; color: #12376f; text-decoration: none; font-weight: 700; }
    .article { background: #fff; border-radius: 16px; padding: 28px 28px 24px; box-shadow: 0 12px 32px rgba(20, 41, 78, .08); }
    .meta { color: #4b6a93; font-size: 13px; font-weight: 700; margin-bottom: 8px; }
    h1 { margin: 0 0 18px; font-size: 40px; line-height: 1.15; }
    p { color: #374c6a; line-height: 1.8; font-size: 17px; }
    .cta { margin-top: 24px; }
    .cta a { display: inline-block; background: #12376f; color: #fff; text-decoration: none; padding: 12px 20px; border-radius: 999px; font-weight: 700; }
  </style>
</head>
<body>
  <div class="wrap">
    <a class="back-link" href="/blog">← All blog posts</a>
    <article class="article">
      <div class="meta">${post.category} • ${post.date}</div>
      <h1>${post.title}</h1>
      ${sections}
      <div class="cta"><a href="/">Book a service</a></div>
    </article>
  </div>
</body>
</html>`;
}

function serveFrontend(request, response) {
    const requestedPath = new URL(request.url, 'http://localhost').pathname;

    if (requestedPath.startsWith('/api/')) {
        sendJson(response, 404, { error: 'API not found.' });
        return;
    }

    if (requestedPath === '/blog' || requestedPath === '/blog/') {
        response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        response.end(renderBlogPage());
        return;
    }

    const blogMatch = requestedPath.match(/^\/blog\/([^/]+)\/?>?$/i);
    if (blogMatch) {
        const post = blogPosts.find(item => item.slug.toLowerCase() === blogMatch[1].toLowerCase());
        if (post) {
            response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            response.end(renderBlogPage(post));
            return;
        }
        response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        response.end('Blog post not found');
        return;
    }

    const normalizedPath = requestedPath === '/' ? '/index.html' : requestedPath;
    const filePath = path.resolve(ROOT, `.${normalizedPath}`);
    const relativePath = path.relative(ROOT, filePath);
    const insideRoot = relativePath && !relativePath.startsWith('..') && !path.isAbsolute(relativePath);

    if (!insideRoot) {
        response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        response.end('Not found');
        return;
    }

    const rootIndexPath = path.join(ROOT, 'index.html');

    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        serveFile(response, filePath);
        return;
    }

    if (fs.existsSync(rootIndexPath)) {
        serveFile(response, rootIndexPath);
        return;
    }

    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
}

const server = http.createServer(async (request, response) => {
    if (request.method === 'POST' && request.url === '/api/visitors') {
        try {
            const rawBody = await readRequestBody(request);
            const counts = await trackVisitor(JSON.parse(rawBody || '{}'));
            sendJson(response, 200, counts);
        } catch (error) {
            const statusCode = error.statusCode || (error instanceof SyntaxError ? 400 : 502);
            sendJson(response, statusCode, { error: error.message || 'Visitor counter unavailable.' });
        }
        return;
    }

    if (request.method === 'POST' && request.url === '/api/enquiries') {
        try {
            const rawBody = await readRequestBody(request);
            const body = JSON.parse(rawBody || '{}');
            const requiredFields = ['name', 'phone', 'service'];
            if (requiredFields.some(field => typeof body[field] !== 'string' || !body[field].trim())) {
                sendJson(response, 400, { error: 'Name, phone and service are required.' });
                return;
            }

            const enquiry = {
                id: crypto.randomUUID(),
                name: sanitizeText(body.name),
                phone: sanitizeText(body.phone),
                service: sanitizeText(body.service),
                location: sanitizeText(body.location),
                message: sanitizeText(body.message),
                createdAt: new Date().toISOString()
            };

            saveEnquiry(enquiry);
            response.writeHead(201, {
                'Content-Type': 'application/json; charset=utf-8',
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'POST, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type'
            });
            response.end(JSON.stringify({ success: true, id: enquiry.id }));
        } catch (error) {
            sendJson(response, error.statusCode || 400, { error: error.statusCode === 413 ? error.message : 'Invalid enquiry data.' });
        }
        return;
    }

    if (request.method === 'OPTIONS' && request.url === '/api/enquiries') {
        response.writeHead(204, {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type'
        });
        response.end();
        return;
    }

    if (request.method === 'GET') {
        serveFrontend(request, response);
        return;
    }

    sendJson(response, 405, { error: 'Method not allowed.' });
});

server.listen(PORT, () => {
    console.log(`My Solar Services running at http://localhost:${PORT}`);
});
