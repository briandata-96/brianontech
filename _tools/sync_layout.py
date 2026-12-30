#!/usr/bin/env python3
"""Đồng bộ header, menu, footer và file CSS cho MỌI trang .html của brianontech.com.

Chạy từ thư mục gốc repo:  python3 _tools/sync_layout.py
Chạy lại mỗi khi thêm trang mới hoặc đổi menu. Muốn đổi menu, chỉ sửa NAV / FOOT bên dưới.
Thư mục bắt đầu bằng "_" không được GitHub Pages đăng lên web.
"""
import os, re, subprocess, sys

SITE = "https://brianontech.com"
CSS_VERSION = "20261230b"   # đổi số này khi sửa style.css để trình duyệt tải bản mới

NAV = {  # (khóa mục, nhãn, link)
    "vi": [("home", "Trang chủ", "/"), ("project", "Dự án", "/project/"), ("tech", "Kỹ thuật", "/3d/"),
           ("cv", "CV", "/cv/"), ("plan", "Milo", "/milo/")],
    "en": [("home", "Home", "/en.html"), ("project", "Projects", "/project/en.html"), ("tech", "Technical", "/3d/en.html"),
           ("cv", "CV", "/cv/en.html"), ("plan", "Milo", "/milo/en.html")],
}
CTA = {"vi": ("Đọc bài mới", "/bang-theo-doi-du-an.html"), "en": ("Latest post", "/project-tracker.html")}
TXT = {
    "vi": dict(desc="Ghi chép về quản lý dự án và phát triển sản phẩm nội thất.", go="Đi tới", lang="Ngôn ngữ", theme="Đổi sáng tối"),
    "en": dict(desc="Notes on project management and furniture product development.", go="Go to", lang="Language", theme="Toggle light and dark"),
}
# Trang thuộc mục nào: theo thư mục, theo tên file, hoặc theo link chủ đề trong bài.
DIR_SECTION = {"project": "project", "3d": "tech", "cv": "cv", "milo": "plan"}
FILE_SECTION = {"index.html": "home", "en.html": "home",
                "quan-ly-du-an.html": "project", "project-management.html": "project",
                "thiet-ke-va-phat-trien-san-pham.html": "tech", "design-and-product-development.html": "tech"}
TOPIC_LINK = {"quan-ly-du-an.html": "project", "project-management.html": "project",
              "thiet-ke-va-phat-trien-san-pham.html": "tech", "design-and-product-development.html": "tech"}
LANDING = {"index.html", "en.html"}  # trang chính của từng mục (aria-current="page")

SUN_MOON = ('<svg class="moon" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/></svg>'
            '<svg class="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/></svg>')
FONTS = '<link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..800&display=swap" rel="stylesheet">'

def absolute(href, path):
    if href.startswith("http"):
        return href
    base = os.path.dirname(path)
    p = os.path.normpath(os.path.join(base, href)).replace("\\", "/")
    if href.endswith("/") or href in (".", "./"):
        p = "" if p == "." else p + "/"
    return f"{SITE}/{p}" if p else f"{SITE}/"

def section_of(path, html):
    d = path.split("/")[0] if "/" in path else ""
    if d in DIR_SECTION:
        return DIR_SECTION[d]
    if path in FILE_SECTION:
        return FILE_SECTION[path]
    for f, s in TOPIC_LINK.items():
        if re.search(r'class="tag"[^>]*>.*?href="[^"]*' + re.escape(f), html, re.S) or re.search(r'<a[^>]*class="tag"[^>]*href="[^"]*' + re.escape(f), html):
            return s
    for f, s in TOPIC_LINK.items():
        if f'href="{f}"' in html:
            return s
    return None

def build(path, html):
    m = re.search(r'<html lang="(vi|en)"', html)
    if not m:
        return None
    lang = m.group(1)
    t = TXT[lang]
    head = re.search(r'<header class="top">.*?</header>', html, re.S)
    if not head:
        return None
    vi = re.search(r'<a href="([^"]*)" lang="vi"', head.group(0))
    en = re.search(r'<a href="([^"]*)" lang="en"', head.group(0))
    vi_h, en_h = absolute(vi.group(1), path), absolute(en.group(1), path)
    sec = section_of(path, html)
    landing = os.path.basename(path) in LANDING
    nav = []
    for key, label, href in NAV[lang]:
        cur = ""
        if key == sec:
            cur = ' aria-current="page"' if landing else ' aria-current="true"'
        nav.append(f'<a{cur} href="{SITE}{href}">{label}</a>')
    home = SITE + NAV[lang][0][2]
    cta_t, cta_h = CTA[lang]
    header = (f'<header class="top"><div class="w">\n'
              f'<a class="brand" href="{home}"><img src="{SITE}/favicon.svg" alt="">Brianontech</a>\n'
              f'<nav class="nav">{"".join(nav)}</nav>\n'
              f'<div class="tools"><a href="{vi_h}" lang="vi"{" aria-current=\"true\"" if lang=="vi" else ""}>VI</a>'
              f'<a href="{en_h}" lang="en"{" aria-current=\"true\"" if lang=="en" else ""}>EN</a>\n'
              f'<button class="theme" type="button" aria-label="{t["theme"]}" title="{t["theme"]}">{SUN_MOON}</button>'
              f'<a class="cta" href="{SITE}{cta_h}">{cta_t}</a></div>\n'
              f'</div></header>')
    go = "".join(f'<a href="{SITE}{href}">{label}</a>' for _, label, href in NAV[lang])
    footer = (f'<footer><div class="w">\n<div class="f">\n'
              f'<div><h3>Brianontech</h3><p>{t["desc"]}</p></div>\n'
              f'<div><h3>{t["go"]}</h3>{go}</div>\n'
              f'<div><h3>{t["lang"]}</h3><a href="{vi_h}" lang="vi">Tiếng Việt</a><a href="{en_h}" lang="en">English</a></div>\n'
              f'</div>\n<p class="copy">© 2026 Brianontech &middot; Photos: Pexels</p>\n</div></footer>')
    out = html.replace(head.group(0), header, 1)
    out, n = re.subn(r'<footer>.*?</footer>', lambda _: footer, out, count=1, flags=re.S)
    out = re.sub(r'<body[^>]*>', '<body>', out, count=1)
    out = re.sub(r'<link rel="stylesheet" href="(?:https://brianontech\.com/)?style\.css(?:\?v=[^"]*)?">',
                 f'<link rel="stylesheet" href="{SITE}/style.css?v={CSS_VERSION}">', out)
    out = re.sub(r'<link href="https://fonts\.googleapis\.com/css2\?[^"]*" rel="stylesheet">', FONTS, out)
    return out

IMG_RE = re.compile(r'<img(?P<pre>[^>]*?) src="(?P<base>(?:https://brianontech\.com/)?)(?P<name>img-[a-z0-9-]+)\.jpg"(?P<post>[^>]*)>')

def add_srcset(html):
    """Ảnh nào có bản lớn img-ten-2400.jpg trong repo thì thêm srcset để màn hình nét (retina) tải bản lớn."""
    def fix(m):
        tag = m.group(0)
        if "srcset=" in tag or not os.path.exists(m.group("name") + "-2400.jpg"):
            return tag
        base, name = m.group("base"), m.group("name")
        sizes = "(max-width: 1120px) 100vw, 1080px" if 'class="cover"' in tag else "(max-width: 720px) 100vw, 540px"
        return (f'<img{m.group("pre")} src="{base}{name}.jpg" srcset="{base}{name}.jpg 1200w, {base}{name}-2400.jpg 2400w"'
                f' sizes="{sizes}"{m.group("post")}>')
    return IMG_RE.sub(fix, html)

def main():
    root = subprocess.check_output(["git", "rev-parse", "--show-toplevel"], text=True).strip()
    os.chdir(root)
    files = subprocess.check_output(["git", "ls-files", "*.html"], text=True).split()
    changed = []
    for f in files:
        html = open(f, encoding="utf-8").read()
        new = build(f, html)
        if new is None:
            print("bỏ qua (không có header chuẩn):", f, file=sys.stderr)
            continue
        new = add_srcset(new)
        if new != html:
            open(f, "w", encoding="utf-8").write(new)
            changed.append(f)
    print(f"đã đồng bộ {len(changed)} trang")
    for f in changed:
        print("  ", f)

if __name__ == "__main__":
    main()
