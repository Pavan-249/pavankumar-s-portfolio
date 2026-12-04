// Rehype plugin for article images (Core Web Vitals):
//  - width/height read from the file in /public, so the browser reserves space (no layout shift)
//  - decoding="async" on every image
//  - loading="lazy" on every image except the first, which may be the page's LCP element
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const PUBLIC_DIR = fileURLToPath(new URL('../../public/', import.meta.url));

function dimensions(buf) {
  // PNG: IHDR width/height at bytes 16-23
  if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) {
    return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  }
  // GIF
  if (buf.length > 10 && buf.toString('ascii', 0, 3) === 'GIF') {
    return { w: buf.readUInt16LE(6), h: buf.readUInt16LE(8) };
  }
  // WebP (lossy, lossless, extended)
  if (buf.length > 30 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
    const chunk = buf.toString('ascii', 12, 16);
    if (chunk === 'VP8 ') return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff };
    if (chunk === 'VP8L') {
      const b = buf.readUInt32LE(21);
      return { w: (b & 0x3fff) + 1, h: ((b >> 14) & 0x3fff) + 1 };
    }
    if (chunk === 'VP8X') return { w: buf.readUIntLE(24, 3) + 1, h: buf.readUIntLE(27, 3) + 1 };
  }
  // JPEG: walk segments to the first SOFn marker
  if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) { i++; continue; }
      const marker = buf[i + 1];
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { w: buf.readUInt16BE(i + 7), h: buf.readUInt16BE(i + 5) };
      }
      i += 2 + buf.readUInt16BE(i + 2);
    }
  }
  // SVG: explicit width/height, else viewBox
  const head = buf.toString('utf8', 0, Math.min(buf.length, 4096));
  const svg = head.match(/<svg\b[^>]*>/i)?.[0];
  if (svg) {
    const num = (attr) => {
      const m = svg.match(new RegExp(`\\s${attr}="([\\d.]+)(px)?"`, 'i'));
      return m ? Math.round(parseFloat(m[1])) : undefined;
    };
    const w = num('width'), h = num('height');
    if (w && h) return { w, h };
    const vb = svg.match(/viewBox="\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)\s*"/i);
    if (vb) return { w: Math.round(parseFloat(vb[1])), h: Math.round(parseFloat(vb[2])) };
  }
  return undefined;
}

export default function rehypeImageAttrs() {
  return (tree) => {
    let index = 0;
    const walk = (node) => {
      if (node.type === 'element' && node.tagName === 'img') {
        const props = (node.properties ??= {});
        const src = typeof props.src === 'string' ? props.src : '';
        if (src.startsWith('/') && !(props.width && props.height)) {
          try {
            const size = dimensions(readFileSync(PUBLIC_DIR + decodeURIComponent(src.slice(1))));
            if (size) {
              props.width = size.w;
              props.height = size.h;
            }
          } catch {
            // Missing or unreadable file: leave the tag as authored.
          }
        }
        props.decoding ??= 'async';
        if (index > 0) props.loading ??= 'lazy';
        index++;
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}
