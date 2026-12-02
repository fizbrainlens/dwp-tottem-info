param(
	[string]$Root = (Join-Path $PSScriptRoot "site"),
	[int]$Port = 8080
)

# Tiny multi-threaded static file server (no install needed, uses built-in .NET).
Add-Type -TypeDefinition @"
using System;
using System.IO;
using System.Net;
using System.Threading;
using System.Collections.Generic;

public class StaticServer {
	static readonly Dictionary<string,string> Mime = new Dictionary<string,string>(StringComparer.OrdinalIgnoreCase) {
		{".html","text/html; charset=utf-8"},{".js","text/javascript; charset=utf-8"},{".css","text/css; charset=utf-8"},
		{".json","application/json"},{".txt","text/plain; charset=utf-8"},{".svg","image/svg+xml"},
		{".png","image/png"},{".webp","image/webp"},{".jpg","image/jpeg"},{".jpeg","image/jpeg"},
		{".ico","image/x-icon"},{".woff2","font/woff2"},{".woff","font/woff"},{".mp4","video/mp4"},
		{".webm","video/webm"},{".map","application/json"}
	};
	string root; HttpListener l = new HttpListener();

	public StaticServer(string root, int port) {
		this.root = Path.GetFullPath(root);
		l.Prefixes.Add("http://localhost:" + port + "/");
		l.Prefixes.Add("http://127.0.0.1:" + port + "/");
	}

	public void Run() {
		l.Start();
		while (true) {
			HttpListenerContext c = l.GetContext();
			ThreadPool.QueueUserWorkItem(delegate { try { Handle(c); } catch { try { c.Response.Abort(); } catch {} } });
		}
	}

	void Handle(HttpListenerContext c) {
		string rel = Uri.UnescapeDataString(c.Request.Url.AbsolutePath).TrimStart('/');
		string path = Path.GetFullPath(Path.Combine(root, rel.Replace('/', Path.DirectorySeparatorChar)));
		if (!path.StartsWith(root, StringComparison.OrdinalIgnoreCase)) { Status(c, 403); return; }
		if (Directory.Exists(path)) path = Path.Combine(path, "index.html");
		if (!File.Exists(path)) {
			string nf = Path.Combine(root, "404.html");
			if (File.Exists(nf)) { Send(c, nf, 404); } else { Status(c, 404); }
			return;
		}
		Send(c, path, 200);
	}

	void Status(HttpListenerContext c, int code) { c.Response.StatusCode = code; c.Response.Close(); }

	void Send(HttpListenerContext c, string path, int code) {
		string mime; if (!Mime.TryGetValue(Path.GetExtension(path), out mime)) mime = "application/octet-stream";
		using (FileStream fs = new FileStream(path, FileMode.Open, FileAccess.Read, FileShare.Read)) {
			long len = fs.Length, start = 0, end = len - 1;
			string range = c.Request.Headers["Range"];
			if (code == 200 && range != null && range.StartsWith("bytes=")) {
				string[] p = range.Substring(6).Split('-');
				if (p[0] != "") { start = long.Parse(p[0]); if (p.Length > 1 && p[1] != "") end = Math.Min(long.Parse(p[1]), len - 1); }
				else if (p.Length > 1 && p[1] != "") { start = Math.Max(0, len - long.Parse(p[1])); }
				if (start > end || start >= len) { c.Response.StatusCode = 416; c.Response.Close(); return; }
				c.Response.StatusCode = 206;
				c.Response.AddHeader("Content-Range", "bytes " + start + "-" + end + "/" + len);
			} else { c.Response.StatusCode = code; }
			c.Response.ContentType = mime;
			c.Response.AddHeader("Accept-Ranges", "bytes");
			c.Response.ContentLength64 = end - start + 1;
			fs.Seek(start, SeekOrigin.Begin);
			byte[] buf = new byte[81920]; long left = end - start + 1;
			while (left > 0) {
				int n = fs.Read(buf, 0, (int)Math.Min(buf.Length, left));
				if (n <= 0) break;
				c.Response.OutputStream.Write(buf, 0, n); left -= n;
			}
			c.Response.OutputStream.Close();
		}
	}
}
"@

if (-not (Test-Path (Join-Path $Root "index.html"))) {
	Write-Host "index.html tidak ditemukan di $Root" -ForegroundColor Red
	exit 1
}
Write-Host "Serving $Root di http://localhost:$Port/  (tutup jendela ini untuk berhenti)"
(New-Object StaticServer($Root, $Port)).Run()
