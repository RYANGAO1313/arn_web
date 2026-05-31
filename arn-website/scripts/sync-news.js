const fs = require('fs');
const path = require('path');

const NEWS_DIR = path.join(__dirname, '../data/news');
const WELFARE_DIR = path.join(__dirname, '../data/welfare');
const OUTPUT_COMPANY = path.join(__dirname, '../data/news/company_news.json');
const OUTPUT_WELFARE = path.join(__dirname, '../data/welfare/public_welfare.json');

// Parse frontmatter from MD content
function parseFrontmatter(content) {
  const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/);
  if (!frontmatterMatch) return { meta: {}, body: content };

  const meta = {};
  const lines = frontmatterMatch[1].split('\n');

  lines.forEach(line => {
    const colonIndex = line.indexOf(':');
    if (colonIndex > 0) {
      const key = line.slice(0, colonIndex).trim();
      const value = line.slice(colonIndex + 1).trim().replace(/^["']|["']$/g, '');
      meta[key] = value;
    }
  });

  return {
    meta,
    body: content.slice(frontmatterMatch[0].length)
  };
}

// Extract main content (remove nav links and headers)
function extractContent(body) {
  const lines = body.split('\n');
  const contentStart = lines.findIndex(line => line.startsWith('## '));
  if (contentStart === -1) return '';
  return lines.slice(contentStart).join('\n').trim();
}

// Extract title from ## header
function extractTitle(body) {
  const match = body.match(/^##\s+(.+)/m);
  return match ? match[1].trim() : '';
}

// Extract date from content
function extractDate(body) {
  const match = body.match(/发布时间[：:]\s*(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : '';
}

// Extract author (look for last meaningful line that is not a link or nav)
function extractAuthor(body) {
  // Remove links and navigation, get last non-empty line
  const lines = body.split('\n');
  let foundAuthor = '';
  let passedContent = false;

  for (let i = lines.length - 1; i >= 0; i--) {
    const line = lines[i].trim();
    // Skip empty lines, links, navigation
    if (!line) continue;
    if (line.startsWith('[') || line.startsWith('- [')) continue;
    if (line.includes('上一篇') || line.includes('下一篇') || line.includes('返回列表')) continue;
    if (line.includes('来源：') || line.includes('发布时间：')) continue;
    if (line.startsWith('![') || line.startsWith('##')) continue;
    // Author pattern: looks like a name followed by a possible department
    if (line.length > 0 && line.length < 30 && /^[^\[]+$/.test(line)) {
      foundAuthor = line;
      break;
    }
  }

  return foundAuthor;
}

// Clean content - remove meta lines and navigation
function cleanContent(body) {
  const lines = body.split('\n');
  const cleaned = [];
  let inContent = false;

  for (const line of lines) {
    // Start content from first ## header
    if (line.startsWith('## ')) {
      inContent = true;
      cleaned.push(line);
      continue;
    }
    if (!inContent) continue;

    // Skip meta lines
    if (line.includes('发布时间：') || line.includes('人气：') || line.includes('来源：')) continue;
    // Skip navigation links
    if (line.startsWith('[') || line.startsWith('- [')) continue;
    if (line.includes('上一篇') || line.includes('下一篇') || line.includes('返回列表')) continue;
    // Skip image captions
    if (line.startsWith('![')) continue;

    cleaned.push(line);
  }

  return cleaned.join('\n').trim();
}

// Extract ID from source URL or generate from filename
function extractId(meta, filename) {
  if (meta.source) {
    const match = meta.source.match(/[?&]id=(\d+)/);
    if (match) return match[1];
  }
  // Fallback: use filename without extension, only ASCII chars
  return filename.replace(/\.md$/, '').replace(/[^a-zA-Z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '').slice(0, 30) || 'news';
}

function processNewsFile(filepath) {
  const content = fs.readFileSync(filepath, 'utf-8');
  const filename = path.basename(filepath);
  const { meta, body } = parseFrontmatter(content);
  const title = extractTitle(body) || meta.title || filename;
  const date = extractDate(body) || meta.created || '';
  const rawContent = extractContent(body);
  const cleanedContent = cleanContent(rawContent);
  const author = extractAuthor(rawContent) || '';

  return {
    id: extractId(meta, filename),
    title,
    date,
    author,
    source: meta.source || '',
    excerpt: meta.description || '',
    content: cleanedContent,
    tags: meta.tags || []
  };
}

function main() {
  // Read company news from root news directory
  const companyFiles = fs.readdirSync(NEWS_DIR).filter(f => f.endsWith('.md'));
  const companyNews = companyFiles.map(f => {
    const filepath = path.join(NEWS_DIR, f);
    return processNewsFile(filepath);
  });

  // Read welfare news from welfare subdirectory
  const welfareFiles = fs.existsSync(WELFARE_DIR)
    ? fs.readdirSync(WELFARE_DIR).filter(f => f.endsWith('.md'))
    : [];
  const welfareNews = welfareFiles.map(f => {
    const filepath = path.join(WELFARE_DIR, f);
    return processNewsFile(filepath);
  });

  // Sort each by date descending
  const sortByDate = (arr) => arr.sort((a, b) => {
    if (!a.date && !b.date) return 0;
    if (!a.date) return 1;
    if (!b.date) return -1;
    return new Date(b.date) - new Date(a.date);
  });

  sortByDate(companyNews);
  sortByDate(welfareNews);

  fs.writeFileSync(OUTPUT_COMPANY, JSON.stringify(companyNews, null, 2), 'utf-8');
  console.log(`Synced ${companyNews.length} company news items to company_news.json`);

  fs.writeFileSync(OUTPUT_WELFARE, JSON.stringify(welfareNews, null, 2), 'utf-8');
  console.log(`Synced ${welfareNews.length} welfare news items to public_welfare.json`);
}

main();