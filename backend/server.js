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
    const blogCss = `
    :root { color-scheme: light; --ink: #19352a; --muted: #52675b; --green: #176b45; --green-dark: #105536; --soft: #edf5e8; --canvas: #f6f8f3; --line: #dce6da; }
    *, *::before, *::after { box-sizing: border-box; }
    body { font-family: "Noto Sans Devanagari", "Space Grotesk", system-ui, -apple-system, sans-serif; background: var(--canvas); color: var(--ink); margin: 0; font-size: 16px; line-height: 1.6; }
    .wrap { width: 100%; max-width: 960px; margin: 0 auto; padding: 18px 14px 48px; }
    .back-link { display: inline-flex; align-items: center; min-height: 44px; padding: 6px 14px; margin-bottom: 16px; border: 1px solid #cfe0ce; border-radius: 999px; background: #fff; color: var(--green-dark); text-decoration: none; font-size: 14px; font-weight: 700; }
    h1 { margin: 0 0 18px; font-size: clamp(24px, 6.5vw, 40px); line-height: 1.2; letter-spacing: -0.03em; }
    .blog-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
    .blog-card, .article { background: #fff; border: 1px solid var(--line); border-radius: 18px; padding: 20px 16px; box-shadow: 0 8px 22px rgba(25, 53, 42, .06); }
    .blog-meta, .meta { color: var(--green); font-size: 13px; font-weight: 750; margin-bottom: 8px; }
    h2 { margin: 0 0 10px; font-size: clamp(19px, 4.8vw, 24px); line-height: 1.3; }
    h2 a { color: var(--ink); text-decoration: none; }
    h2 a:hover { color: var(--green); }
    p { margin: 0 0 14px; color: var(--muted); font-size: 15.5px; line-height: 1.7; }
    .blog-link, .cta a { display: inline-flex; align-items: center; justify-content: center; width: 100%; min-height: 48px; padding: 11px 18px; border-radius: 12px; background: var(--green); color: #fff; text-decoration: none; font-size: 14.5px; font-weight: 750; }
    .cta { margin-top: 22px; display: grid; gap: 10px; }
    .cta a.cta-secondary { background: var(--soft); color: var(--green-dark); border: 1px solid #cfe0ce; }
    @media (min-width: 640px) {
      .wrap { padding: 32px 24px 64px; }
      .blog-card, .article { padding: 26px 24px; }
      .blog-link { width: auto; }
      .cta { display: flex; flex-wrap: wrap; }
      .cta a { width: auto; min-width: 190px; }
    }`;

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
  <meta name="theme-color" content="#176b45" />
  <title>Solar Tips Blog | My Solar Services</title>
  <style>${blogCss}</style>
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
  <meta name="theme-color" content="#176b45" />
  <title>${post.title} | My Solar Services</title>
  <style>${blogCss}</style>
</head>
<body>
  <div class="wrap">
    <a class="back-link" href="/blog">← All blog posts</a>
    <article class="article">
      <div class="meta">${post.category} • ${post.date}</div>
      <h1>${post.title}</h1>
      ${sections}
      <div class="cta">
        <a href="/enquiry.html">Book a service</a>
        <a class="cta-secondary" href="/">Back to home</a>
      </div>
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
