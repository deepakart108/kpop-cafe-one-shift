"""Verify the static site over HTTP under its GitHub Pages project subpath."""
import functools
import http.server
import pathlib
import re
import shutil
import tempfile
import threading
import urllib.request

slug = "kpop-cafe-one-shift"
root = pathlib.Path(__file__).resolve().parent.parent
with tempfile.TemporaryDirectory() as directory:
    shutil.copytree(root / "docs", pathlib.Path(directory) / slug)
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=directory)
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{server.server_port}/{slug}/"
    try:
        expected = {
            "": "text/html", "style.css": "text/css", "game.mjs": "javascript",
            "rules.mjs": "javascript", "open.webp": "image/webp", "close.webp": "image/webp"
        }
        for file, mime in expected.items():
            with urllib.request.urlopen(url + file, timeout=4) as response:
                assert response.status == 200
                assert mime in response.headers.get_content_type(), (file, response.headers)
                data = response.read()
                if file.endswith("webp"):
                    assert data[:4] == b"RIFF" and data[8:12] == b"WEBP"
                elif file == "":
                    assert "K-pop Café: One Shift" in data.decode()
                    assert set(re.findall(r'(?:src|href)="\./([^"]+)"', data.decode())) == {"style.css", "game.mjs", "open.webp"}
                elif file == "game.mjs":
                    assert all(path in data for path in (b"./rules.mjs", b"./open.webp", b"./close.webp"))
                print(f"OK {url}{file} ({response.headers.get_content_type()})")
    finally:
        server.shutdown()
        server.server_close()
