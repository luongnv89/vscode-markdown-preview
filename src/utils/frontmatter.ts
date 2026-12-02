import YAML from 'yaml';
import { escapeHtml } from './htmlEscape';

export interface FrontmatterResult {
  frontmatter: Record<string, unknown> | null;
  body: string;
  linesConsumed: number;
}

// The closing fence is a whole line: '---' optionally followed by spaces or
// tabs, then a line break or the end of the document. '---x' or '----' is
// body text, not a closer. CRLF line endings are accepted throughout.
const FRONTMATTER_RE = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/;

// Source lines the matched block spans; the body starts on the next line.
function countLines(block: string): number {
  return block.split(/\r?\n/).length - (block.endsWith('\n') ? 1 : 0);
}

function isUrl(value: string): boolean {
  return /^https?:\/\//.test(value);
}

function isImageUrl(value: string): boolean {
  return /\.(png|svg|jpg|jpeg|gif|webp)(\?.*)?$/i.test(value) || /shields\.io/.test(value);
}

function renderValue(value: unknown, resolveSrc: (src: string) => string): string {
  if (typeof value === 'string') {
    if (isImageUrl(value)) {
      return `<img src="${escapeHtml(resolveSrc(value))}" alt="badge" class="frontmatter-badge">`;
    }
    if (isUrl(value)) {
      return `<a href="${escapeHtml(value)}" class="frontmatter-link">${escapeHtml(value)}</a>`;
    }
    return escapeHtml(value);
  }
  if (typeof value === 'boolean' || typeof value === 'number') {
    return `<code>${String(value)}</code>`;
  }
  if (Array.isArray(value)) {
    return value
      .map((item) => `<span class="frontmatter-tag">${renderValue(item, resolveSrc)}</span>`)
      .join(' ');
  }
  if (typeof value === 'object' && value !== null) {
    return `<code>${escapeHtml(JSON.stringify(value, null, 2))}</code>`;
  }
  return escapeHtml(String(value));
}

export function parseFrontmatter(content: string): FrontmatterResult {
  const match = content.match(FRONTMATTER_RE);
  if (!match) {
    return { frontmatter: null, body: content, linesConsumed: 0 };
  }

  const raw = match[1].trim();
  const linesConsumed = countLines(match[0]);
  if (!raw) {
    // Empty frontmatter block (---\n---)
    return { frontmatter: null, body: content.slice(match[0].length), linesConsumed };
  }

  try {
    const parsed = YAML.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) {
      return { frontmatter: null, body: content.slice(match[0].length), linesConsumed };
    }
    return {
      frontmatter: parsed as Record<string, unknown>,
      body: content.slice(match[0].length),
      linesConsumed,
    };
  } catch {
    // Malformed YAML — strip the block, skip card
    return { frontmatter: null, body: content.slice(match[0].length), linesConsumed };
  }
}

export function renderFrontmatterHtml(
  data: Record<string, unknown>,
  resolveSrc: (src: string) => string = (src) => src
): string {
  const title = typeof data.title === 'string' ? escapeHtml(data.title) : 'Metadata';

  let rows = '';
  for (const [key, value] of Object.entries(data)) {
    rows += `<tr>
      <td class="frontmatter-key">${escapeHtml(key)}</td>
      <td class="frontmatter-value">${renderValue(value, resolveSrc)}</td>
    </tr>\n`;
  }

  return `<details open class="frontmatter-card">
  <summary class="frontmatter-summary">${title}</summary>
  <table class="frontmatter-table">
    <tbody>
      ${rows}
    </tbody>
  </table>
</details>\n`;
}
