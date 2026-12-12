const http = require('http');
const fs = require('fs');
const path = require('path');

const root = __dirname;
const commentsFile = path.join(root, 'comments.json');
const port = Number(process.env.PORT) || 4173;

if (!fs.existsSync(commentsFile)) {
    fs.writeFileSync(commentsFile, '[]\n', 'utf8');
}

const mimeTypes = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.m4a': 'audio/mp4',
    '.mp4': 'video/mp4'
};

function readComments() {
    try {
        const value = JSON.parse(fs.readFileSync(commentsFile, 'utf8'));
        return Array.isArray(value) ? value : [];
    } catch (error) {
        console.error('Unable to read comments:', error);
        return [];
    }
}

function sendJson(response, status, value) {
    response.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store'
    });
    response.end(JSON.stringify(value));
}

function readJson(request) {
    return new Promise((resolve, reject) => {
        let body = '';
        request.on('data', function (chunk) {
            body += chunk;
            if (body.length > 20000) {
                reject(new Error('Request is too large.'));
                request.destroy();
            }
        });
        request.on('end', function () {
            try {
                resolve(JSON.parse(body || '{}'));
            } catch (error) {
                reject(new Error('Invalid JSON.'));
            }
        });
    });
}

const server = http.createServer(async function (request, response) {
    if (request.url === '/api/comments' && request.method === 'GET') {
        sendJson(response, 200, { comments: readComments() });
        return;
    }

    if (request.url === '/api/comments' && request.method === 'POST') {
        try {
            const data = await readJson(request);
            const name = String(data.name || '').trim();
            const comment = String(data.comment || '').trim();

            if (name.length < 1 || name.length > 60) {
                sendJson(response, 400, { message: 'Name must be between 1 and 60 characters.' });
                return;
            }
            if (comment.length < 1 || comment.length > 1000) {
                sendJson(response, 400, { message: 'Comment must be between 1 and 1000 characters.' });
                return;
            }

            const comments = readComments();
            const entry = {
                id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
                name,
                comment,
                createdAt: new Date().toISOString()
            };
            comments.push(entry);
            fs.writeFileSync(commentsFile, JSON.stringify(comments, null, 2) + '\n', 'utf8');
            sendJson(response, 201, { success: true, comment: entry });
        } catch (error) {
            sendJson(response, 400, { message: error.message || 'Unable to post comment.' });
        }
        return;
    }

    const urlPath = decodeURIComponent(request.url.split('?')[0]);
    const requestedPath = urlPath === '/' ? '/index.html' : urlPath;
    const filePath = path.resolve(root, '.' + requestedPath);

    if (filePath !== root && !filePath.startsWith(root + path.sep)) {
        response.writeHead(403);
        response.end('Forbidden');
        return;
    }

    fs.stat(filePath, function (error, stats) {
        if (error || !stats.isFile()) {
            response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            response.end('Not found');
            return;
        }

        response.writeHead(200, {
            'Content-Type': mimeTypes[path.extname(filePath).toLowerCase()] || 'application/octet-stream'
        });
        fs.createReadStream(filePath).pipe(response);
    });
});

server.listen(port, '0.0.0.0', function () {
    console.log('Portfolio running at http://localhost:' + port);
});
