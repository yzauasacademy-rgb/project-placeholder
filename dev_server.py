"""Serve the existing static site using the preview's host and port options."""

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument("--port", type=int, default=8080)
parser.add_argument("--host", default="0.0.0.0")
args = parser.parse_args()

handler = partial(SimpleHTTPRequestHandler, directory=str(Path(__file__).parent))
server = ThreadingHTTPServer((args.host, args.port), handler)
print(f"Static site listening on {args.host}:{args.port}", flush=True)
server.serve_forever()