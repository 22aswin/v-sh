"""Run a local static server and expose it publicly using pyngrok.

Usage:
1. Install dependency: pip install pyngrok
2. (Optional) Set your NGROK auth token for stable tunnels:
   export NGROK_AUTH_TOKEN=your_token_here
3. Run: python deploy.py

This will start a local http server on port 8000 and print a public ngrok URL.
"""
import threading
import http.server
import socketserver
import webbrowser
import os
import sys

try:
    from pyngrok import ngrok
except Exception:
    print("pyngrok not installed. Install with: pip install pyngrok")
    sys.exit(1)

PORT = int(os.environ.get('PORT', 8000))

Handler = http.server.SimpleHTTPRequestHandler

def serve():
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print(f"Serving at http://localhost:{PORT}")
        httpd.serve_forever()

def main():
    t = threading.Thread(target=serve, daemon=True)
    t.start()

    try:
        public_url = ngrok.connect(PORT).public_url
        print('Public URL:', public_url)
        webbrowser.open(public_url)
        input('Press Enter to stop the server and tunnel...')
    finally:
        try:
            ngrok.disconnect(public_url)
        except Exception:
            pass

if __name__ == '__main__':
    main()
