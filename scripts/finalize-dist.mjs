// Copy the static Cod page next to the bundles tsdown just wrote and emit
// the SVG launcher jsDelivr can actually execute.
//
// jsDelivr serves .html files from GitHub as text/plain (anti-abuse), so a
// browser shows their source instead of running them. 0K solves this with
// an SVG document containing the page in a foreignObject; Cod does the
// same. The plain HTML is kept for ordinary static hosts.
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = `${root}dist/`;

const escapeCdataEnd = (content) => content.replace(/\]\]>/g, ']]]]><![CDATA[>');

const normalizeInlineStyleAttributes = (attrs) => {
  const normalizedAttrs = attrs
    .replace(
      /\s+(?:rel=(?:"[^"]*"|'[^']*'|[^\s>]+)|crossorigin(?:=(?:"[^"]*"|'[^']*'|[^\s>]+))?)/gi,
      '',
    )
    .trim();

  return normalizedAttrs ? ` ${normalizedAttrs}` : '';
};

const mergeInlineStyles = (existingStyle, extraStyle) => {
  const normalizedExisting = existingStyle?.trim().replace(/;+\s*$/, '') ?? '';
  const normalizedExtra = extraStyle.trim().replace(/;+\s*$/, '');

  return normalizedExisting ? `${normalizedExisting};${normalizedExtra}` : normalizedExtra;
};

const injectBodyStyle = (html) =>
  html.replace(/<body([^>]*)>/i, (_match, attrs) => {
    const styleMatch = attrs.match(/\bstyle\s*=\s*(["'])([\s\S]*?)\1/i);
    const mergedStyle = mergeInlineStyles(
      styleMatch?.[2],
      'margin:0;width:100%;height:100%;overflow:hidden',
    );
    const attrsWithoutStyle = styleMatch ? attrs.replace(styleMatch[0], '').trim() : attrs.trim();

    return attrsWithoutStyle
      ? `<body ${attrsWithoutStyle} style="${mergedStyle}">`
      : `<body style="${mergedStyle}">`;
  });

const makeInlineXhtml = (html) => {
  const blocks = [];
  const stripped = html.replace(
    /<(script|style)([^>]*)>([\s\S]*?)<\/\1>/gi,
    (match, tagName, attrs, content) => {
      if (!content.trim()) {
        blocks.push(match);
      } else if (tagName === 'script') {
        blocks.push(
          `<script>//<![CDATA[\ndocument.addEventListener('DOMContentLoaded', () => {\n${escapeCdataEnd(content)}\n});\n//]]></script>`,
        );
      } else {
        blocks.push(
          `<style${normalizeInlineStyleAttributes(attrs)}>/*<![CDATA[*/\n${escapeCdataEnd(content)}\n/*]]>*/</style>`,
        );
      }
      return `\x00BLOCK${blocks.length - 1}\x00`;
    },
  );

  const transformed = injectBodyStyle(
    stripped
      .replace(/<!doctype html>\s*/i, '')
      .replace(
        /<html([^>]*)>/i,
        '<html xmlns="http://www.w3.org/1999/xhtml"$1 style="width:100%;height:100%">',
      ),
  );

  return transformed.replace(/\x00BLOCK(\d+)\x00/g, (_, i) => blocks[+i]);
};

const makeIndexSvg = (html) => `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
  <foreignObject width="100%" height="100%">
    ${makeInlineXhtml(html)}
  </foreignObject>
</svg>
`;

await mkdir(dist, { recursive: true });
const htmlPath = `${root}src/cod/index.html`;
const html = await readFile(htmlPath, 'utf8');
await copyFile(htmlPath, `${dist}index.html`);
await writeFile(`${dist}index.svg`, makeIndexSvg(html));
