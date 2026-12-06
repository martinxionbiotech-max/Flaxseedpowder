#!/usr/bin/env python3
"""Read-only inventory/audit of the built Astro site.

Outputs reports/full-site-url-inventory.csv and reports/_inventory-summary.json.
No network calls; paths and status come from dist/.
"""
from __future__ import annotations

import csv
import json
import re
from collections import Counter, defaultdict
from html import unescape
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
OUT = ROOT / "reports"
OUT.mkdir(exist_ok=True)


def text_of(html: str, tag: str = "main") -> str:
    m = re.search(rf"<{tag}\b[^>]*>(.*?)</{tag}>", html, re.S | re.I)
    if not m:
        return ""
    s = re.sub(r"<script\b.*?</script>|<style\b.*?</style>", " ", m.group(1), flags=re.S | re.I)
    s = re.sub(r"<[^>]+>", " ", s)
    return re.sub(r"\s+", " ", unescape(s)).strip()


def metas(html: str) -> dict:
    out = {}
    for key in ("description", "robots"):
        m = re.search(rf'<meta[^>]+name="{key}"[^>]+content="([^"]*)"', html, re.I)
        if m:
            out[key] = unescape(m.group(1)).strip()
    for key in ("og:title", "og:image", "og:url"):
        m = re.search(rf'<meta[^>]+property="{key}"[^>]+content="([^"]*)"', html, re.I)
        if m:
            out[key] = unescape(m.group(1)).strip()
    return out


def link_hrefs(html: str, rel: str) -> list[dict]:
    out = []
    for tag in re.findall(r"<link\b[^>]*>", html, re.I):
        if re.search(rf'rel="{re.escape(rel)}"', tag, re.I):
            attrs = dict(re.findall(r'(\w[\w:-]*)="([^"]*)"', tag))
            out.append(attrs)
    return out


def jsonld_blocks(html: str):
    for raw in re.findall(r'<script[^>]+type="application/ld\+json"[^>]*>(.*?)</script>', html, re.S | re.I):
        try:
            yield json.loads(unescape(raw))
        except Exception:
            # Keep a malformed marker rather than silently dropping it.
            yield {"_parse_error": True, "raw": raw[:300]}


def flatten_nodes(value):
    if isinstance(value, dict):
        if "@type" in value:
            yield value
        for v in value.values():
            yield from flatten_nodes(v)
    elif isinstance(value, list):
        for v in value:
            yield from flatten_nodes(v)


def type_list(node: dict) -> list[str]:
    t = node.get("@type", [])
    return [str(x) for x in (t if isinstance(t, list) else [t])]


def page_type(path: str) -> str:
    if path == "/":
        return "Homepage / language selector"
    if path in ("/en/", "/zh/"):
        return "Homepage"
    if re.match(r"^/(en|zh)/products/[^/]+/$", path):
        return "Product detail"
    if path in ("/en/products/", "/zh/products/"):
        return "Product category"
    if re.match(r"^/(en|zh)/product-chain/$", path):
        return "Product category / chain"
    if re.match(r"^/(en|zh)/specifications/[^/]+/$", path):
        return "Specification"
    if path in ("/en/specifications/", "/zh/specifications/"):
        return "Specification index"
    if re.match(r"^/(en|zh)/applications/", path):
        return "Application"
    if re.match(r"^/(en|zh)/resources/[^/]+/$", path):
        return "Technical resource"
    if path in ("/en/resources/", "/zh/resources/"):
        return "Resource hub"
    if re.match(r"^/(en|zh)/(factory|manufacturing-quality|process|haccp|quality-assurance|rnd-lab)/$", path):
        return "Manufacturing / quality"
    if re.match(r"^/(en|zh)/(about|certifications|export-supply|compliance|editorial|methodology|corrections|packaging-logistics|technical-data|standards)/$", path):
        return "Company / compliance"
    if re.match(r"^/(en|zh)/contact/", path):
        return "Contact / RFQ"
    if path.endswith("/privacy/") or path.endswith("/terms/") or path.endswith("/cookies/") or path.endswith("/accessibility/") or path.endswith("/disclaimer/"):
        return "Legal"
    return "Other"


def commercial(path: str, ptype: str) -> str:
    if ptype in ("Product detail", "Product category", "Product category / chain", "Specification", "Specification index", "Contact / RFQ"):
        return "High"
    if ptype in ("Application", "Manufacturing / quality"):
        return "Medium-high"
    if ptype in ("Technical resource", "Resource hub", "Company / compliance"):
        return "Medium"
    if ptype == "Legal":
        return "Low"
    return "Low-medium"


def main():
    pages = []
    html_pages = sorted(DIST.rglob("index.html"))
    for f in html_pages:
        rel = f.relative_to(DIST).as_posix()
        if rel == "404.html" or rel.startswith("404/"):
            continue
        path = "/" + rel[:-len("index.html")]
        if not path.endswith("/"):
            path += "/"
        html = f.read_text(errors="ignore")
        title_m = re.search(r"<title[^>]*>(.*?)</title>", html, re.S | re.I)
        title = unescape(re.sub(r"<[^>]+>", "", title_m.group(1))).strip() if title_m else ""
        h1s = [unescape(re.sub(r"<[^>]+>", "", x)).strip() for x in re.findall(r"<h1\b[^>]*>(.*?)</h1>", html, re.S | re.I)]
        h2s = [unescape(re.sub(r"<[^>]+>", "", x)).strip() for x in re.findall(r"<h2\b[^>]*>(.*?)</h2>", html, re.S | re.I)]
        main_text = text_of(html, "main")
        words = len(re.findall(r"[A-Za-z0-9][A-Za-z0-9'’-]*", main_text))
        cjk = len(re.findall(r"[\u4e00-\u9fff]", main_text))
        canon = link_hrefs(html, "canonical")
        alts = link_hrefs(html, "alternate")
        alt_langs = [x.get("hreflang") for x in alts if x.get("hreflang")]
        md_alt = [x for x in alts if x.get("type") == "text/markdown"]
        meta = metas(html)
        nodes = []
        parse_errors = 0
        for block in jsonld_blocks(html):
            if block.get("_parse_error"):
                parse_errors += 1
                continue
            nodes.extend(flatten_nodes(block))
        types = Counter(t for n in nodes for t in type_list(n))
        products = [n for n in nodes if "Product" in type_list(n)]
        product_offers = [n.get("offers") for n in products if n.get("offers")]
        breadcrumbs = [n for n in nodes if "BreadcrumbList" in type_list(n)]
        crumb_names = []
        for b in breadcrumbs:
            for item in b.get("itemListElement", []) or []:
                if isinstance(item, dict):
                    crumb_names.append(str(item.get("name", "")))
        links = re.findall(r'<a\b[^>]*href="([^"]+)"', html, re.I)
        internal = []
        for href in links:
            u = urlparse(unescape(href))
            if u.scheme or u.netloc:
                if u.netloc in ("chinaflaxseed.com", "www.chinaflaxseed.com"):
                    internal.append(u.path or "/")
            elif href.startswith("/"):
                internal.append(u.path)
        img_tags = re.findall(r"<img\b[^>]*>", html, re.I)
        img_missing_alt = sum(1 for t in img_tags if not re.search(r'alt="[^"]+"', t, re.I))
        page_type_v = page_type(path)
        pages.append({
            "url": path,
            "language": "zh" if path.startswith("/zh/") else ("en" if path.startswith("/en/") else "root"),
            "http_status_local": 200,
            "page_type": page_type_v,
            "title": title,
            "title_length": len(title),
            "meta_description": meta.get("description", ""),
            "description_length": len(meta.get("description", "")),
            "h1": h1s[0] if h1s else "",
            "h1_count": len(h1s),
            "h2_count": len(h2s),
            "h2": " | ".join(h2s[:8]),
            "canonical": canon[0].get("href", "") if canon else "",
            "hreflang_codes": ",".join(alt_langs),
            "schema_types": ",".join(f"{k}:{v}" for k, v in sorted(types.items())),
            "product_nodes": len(products),
            "product_offer_nodes": len(product_offers),
            "breadcrumb_list_nodes": len(breadcrumbs),
            "breadcrumb_names": " > ".join(crumb_names),
            "word_count": words,
            "cjk_char_count": cjk,
            "main_text_sample": main_text[:220],
            "internal_outgoing": len(internal),
            "image_missing_alt": img_missing_alt,
            "markdown_alternate": bool(md_alt),
            "indexability": "noindex" if "noindex" in meta.get("robots", "") else "indexable",
            "search_intent": "",
            "primary_keyword": "",
            "secondary_keywords": "",
            "commercial_relevance": commercial(path, page_type_v),
            "content_quality": "",
            "recommended_action": "",
            "_internal_targets": internal,
        })

    # Incoming links by normalized path.
    by_path = {p["url"]: p for p in pages}
    inbound = Counter()
    for p in pages:
        for target in p["_internal_targets"]:
            if not target:
                continue
            t = target if target.endswith("/") else target + "/"
            if t in by_path:
                inbound[t] += 1
    for p in pages:
        p["internal_incoming"] = inbound[p["url"]]
        del p["_internal_targets"]
        w = p["word_count"]
        if p["page_type"] == "Technical resource":
            p["content_quality"] = "Strong" if w >= 900 and p["h2_count"] >= 5 else ("Adequate" if w >= 700 else "Thin")
            p["recommended_action"] = "Keep; monitor internal links" if w >= 700 else "Deepen with evidence"
        elif p["page_type"] in ("Product detail", "Specification"):
            p["content_quality"] = "Adequate" if w >= 450 else "Review"
            p["recommended_action"] = "Verify identity and supply; keep specification boundaries"
        elif p["page_type"] in ("Legal", "Contact / RFQ"):
            p["content_quality"] = "Review" if w < 300 else "Adequate"
            p["recommended_action"] = "Legal/owner review"
        else:
            p["content_quality"] = "Strong" if w >= 800 else ("Adequate" if w >= 350 else "Review")
            p["recommended_action"] = "Keep and monitor" if w >= 350 else "Review depth"
        # Lightweight intent/keyword inference; explicitly marked INFERRED in reports.
        p["search_intent"] = {
            "Product detail": "Commercial investigation / product selection",
            "Product category": "Commercial",
            "Product category / chain": "Commercial / product-chain evaluation",
            "Specification": "Technical due diligence",
            "Specification index": "Technical due diligence",
            "Application": "Application qualification",
            "Technical resource": "Informational / technical evaluation",
            "Resource hub": "Informational hub",
            "Manufacturing / quality": "Supplier qualification",
            "Company / compliance": "Trust / compliance verification",
            "Contact / RFQ": "Transactional enquiry",
            "Legal": "Policy/legal",
            "Homepage": "Brand / category entry",
            "Homepage / language selector": "Language selection",
        }.get(p["page_type"], "Other")
        slug = p["url"].strip("/").split("/")[-1] if p["url"] != "/" else "china flaxseed ingredients"
        p["primary_keyword"] = slug.replace("-", " ")
        p["secondary_keywords"] = ", ".join([x for x in re.findall(r"[A-Za-z][A-Za-z-]{3,}", p["title"])][:6])

    fields = [
        "url", "language", "http_status_local", "page_type", "title", "title_length",
        "meta_description", "description_length", "h1", "h1_count", "h2_count", "h2",
        "canonical", "hreflang_codes", "schema_types", "product_nodes", "product_offer_nodes",
        "breadcrumb_list_nodes", "breadcrumb_names", "word_count", "cjk_char_count",
        "internal_incoming", "internal_outgoing", "image_missing_alt", "markdown_alternate",
        "indexability", "search_intent", "primary_keyword", "secondary_keywords",
        "commercial_relevance", "content_quality", "recommended_action", "main_text_sample",
    ]
    out_csv = OUT / "02-full-site-url-inventory.csv"
    with out_csv.open("w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=fields, extrasaction="ignore")
        w.writeheader()
        w.writerows(pages)

    summary = {
        "pages": len(pages),
        "by_language": Counter(p["language"] for p in pages),
        "by_type": Counter(p["page_type"] for p in pages),
        "word_count": {
            "en_median": sorted(p["word_count"] for p in pages if p["language"] == "en")[len([p for p in pages if p["language"] == "en"]) // 2],
            "zh_cjk_median": sorted(p["cjk_char_count"] for p in pages if p["language"] == "zh")[len([p for p in pages if p["language"] == "zh"]) // 2],
        },
        "h1_not_one": [p["url"] for p in pages if p["h1_count"] != 1],
        "missing_canonical": [p["url"] for p in pages if not p["canonical"]],
        "noindex": [p["url"] for p in pages if p["indexability"] == "noindex"],
        "image_missing_alt_total": sum(p["image_missing_alt"] for p in pages),
        "breadcrumb_pages": sum(1 for p in pages if p["breadcrumb_list_nodes"]),
        "breadcrumb_duplicate_home": [p["url"] for p in pages if p["breadcrumb_names"].count("Home") > 1 or p["breadcrumb_names"].count("首页") > 1],
        "product_pages": sum(1 for p in pages if p["product_nodes"]),
        "product_offer_pages": sum(1 for p in pages if p["product_offer_nodes"]),
        "low_inbound": sorted([(p["internal_incoming"], p["url"]) for p in pages], key=lambda x: x[0])[:20],
        "types_without_breadcrumb": [p["url"] for p in pages if p["page_type"] not in ("Homepage", "Homepage / language selector", "Legal") and not p["breadcrumb_list_nodes"]],
        "english_description_outliers": [(p["url"], p["description_length"]) for p in pages if p["language"] == "en" and not 140 <= p["description_length"] <= 155],
    }
    (OUT / "_inventory-summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2) + "\n")
    print(json.dumps(summary, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
