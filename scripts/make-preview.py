"""Convierte el export estático de Next (out/) en una vista previa con rutas relativas y sin runtime de Next."""
import os, re, shutil, sys

SRC, DST = "out", "preview"
shutil.rmtree(DST, ignore_errors=True)

def rel_prefix(path):
    depth = path.count("/")  # p.ej. habitaciones/suite-kyma/index.html -> 2
    return "../" * depth

pages = []
for root, _, files in os.walk(SRC):
    for f in files:
        full = os.path.join(root, f)
        rel = os.path.relpath(full, SRC).replace(os.sep, "/")
        if rel.endswith(".txt") or (rel.startswith("_next/") and rel.endswith(".js")):
            continue
        if rel in ("404.html",) or rel.startswith(("_not-found", "404/")):
            continue
        os.makedirs(os.path.dirname(os.path.join(DST, rel)) or DST, exist_ok=True)
        if rel.endswith(".html"):
            pages.append(rel)
        else:
            shutil.copy(full, os.path.join(DST, rel))

for rel in pages:
    html = open(os.path.join(SRC, rel), encoding="utf-8").read()
    p = rel_prefix(rel)
    # Quitar scripts de Next (mantener JSON-LD) y preloads de scripts
    html = re.sub(r'<script(?![^>]*application/ld\+json)[^>]*>.*?</script>', "", html, flags=re.S)
    html = re.sub(r'<link[^>]*rel="(?:preload|modulepreload)"[^>]*as="script"[^>]*/?>', "", html)
    html = re.sub(r'<link[^>]*as="script"[^>]*/?>', "", html)
    # Enlaces internos
    def fix_href(m):
        url = m.group(2)
        path, _, frag = url.partition("#")
        path = path.lstrip("/")
        if path and not path.endswith("/") and "." not in path.split("/")[-1]:
            path += "/"
        target = p + (path + "index.html" if path.endswith("/") or path == "" else path)
        return f'{m.group(1)}="{target}{("#" + frag) if frag else ""}"'
    html = re.sub(r'(href)="(/(?!/)[^"]*)"', fix_href, html)
    # Recursos estáticos
    html = re.sub(r'(src|srcSet|srcset)="/(?!/)', lambda m: f'{m.group(1)}="{p}', html)
    html = re.sub(r'(, )/(images/)', lambda m: f"{m.group(1)}{p}{m.group(2)}", html)
    html = html.replace('url(/_next/', f'url({p}_next/')
    if rel in ("index.html", "opcion-b/index.html"):
        a_on, b_on = (rel == "index.html"), (rel != "index.html")
        style = "padding:8px 16px;border-radius:999px;font:600 12px Manrope,sans-serif;text-decoration:none;"
        on = "background:#1c1c1c;color:#fff;"; off = "color:#1c1c1c;"
        switch = (
            '<div style="position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:80;display:flex;gap:4px;'
            'padding:4px;border-radius:999px;background:rgba(255,255,255,.92);box-shadow:0 10px 30px -10px rgba(0,0,0,.4)">'
            f'<a href="{p}index.html" style="{style}{on if a_on else off}">Portada A</a>'
            f'<a href="{p}opcion-b/index.html" style="{style}{on if b_on else off}">Portada B</a></div>'
        )
        html = html.replace("</body>", switch + "</body>")
    html = html.replace("</body>", f'<script src="{p}preview.js" defer></script></body>')
    out = os.path.join(DST, rel)
    os.makedirs(os.path.dirname(out) or DST, exist_ok=True)
    open(out, "w", encoding="utf-8").write(html)

shutil.copy("scripts/preview-runtime.js", os.path.join(DST, "preview.js"))
# CSS: las fuentes se referencian como /_next/static/media/... -> relativo al CSS
for root, _, files in os.walk(DST):
    for f in files:
        if f.endswith(".css"):
            fp = os.path.join(root, f)
            css = open(fp, encoding="utf-8").read()
            depth = os.path.relpath(fp, DST).count(os.sep)
            css = css.replace("url(/_next/", "url(" + "../" * depth + "_next/")
            open(fp, "w", encoding="utf-8").write(css)
print("pages:", pages)

# Página principal para Artifact: el publicador añade su propio esqueleto (doctype/html/head/body),
# así que dejamos <title> primero y movemos las clases de fuente del <html> con un script en línea.
idx = os.path.join(DST, "index.html")
html = open(idx, encoding="utf-8").read()
html_cls = re.search(r'<html[^>]*class="([^"]*)"', html).group(1)
head = re.search(r"<head>(.*?)</head>", html, re.S).group(1)
body = re.search(r"<body[^>]*>(.*)</body>", html, re.S).group(1)
title = re.search(r"<title>.*?</title>", head, re.S).group(0)
head = head.replace(title, "")
head = re.sub(r'<meta charSet="utf-8"/>|<meta name="viewport"[^>]*/>', "", head)
page = (
    f"{title}\n"
    f'<script>document.documentElement.lang="es-MX";document.documentElement.className+=" {html_cls}";</script>\n'
    f"{head}\n{body}\n"
)
open(idx, "w", encoding="utf-8").write(page)

# Artifact reserva los nombres que empiezan con "_": renombrar _next -> assets
shutil.move(os.path.join(DST, "_next"), os.path.join(DST, "assets"))
for root, _, files in os.walk(DST):
    for f in files:
        if f.endswith(".html"):
            fp = os.path.join(root, f)
            s = open(fp, encoding="utf-8").read().replace("_next/", "assets/")
            open(fp, "w", encoding="utf-8").write(s)
for f in ("sitemap.xml", "robots.txt"):
    if os.path.exists(os.path.join(DST, f)):
        os.remove(os.path.join(DST, f))
