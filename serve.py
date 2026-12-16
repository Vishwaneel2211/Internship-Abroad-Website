"""Local test server that never caches files, so every edit shows up on refresh.
Run in your website folder:   py serve.py     then open http://localhost:8000"""
import http.server, socketserver

class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map,
        '.js': 'text/javascript; charset=utf-8', '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8'}
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
        self.send_header('Pragma', 'no-cache')
        super().end_headers()

socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(('', 8000), Handler) as server:
    print('Serving on http://localhost:8000  (no caching). Press Ctrl+C to stop.')
    server.serve_forever()
