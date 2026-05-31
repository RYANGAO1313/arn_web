---
name: lint
description: Clean up project by removing orphaned files not referenced by the application
type: skill
---

# lint

Remove files from a project that are not connected to the application codebase.

## When to Use

- Project has accumulated orphaned scripts, temp files, screenshots, or build artifacts
- Before committing or sharing the project
- During regular maintenance cleanup

## Method

### 1. Find Orphaned Files

**Loose scripts in project root:**
```bash
find /path/to/project -maxdepth 1 -type f \( -name "*.js" -o -name "*.json" -o -name "*.ts" -o -name "*.tsx" -o -name "*.jsx" \)
```

**Temporary/backup files:**
```bash
find /path/to/project -type f \( -name "*.bak" -o -name "*.tmp" -o -name "*.old" -o -name "*.backup" -o -name "_*" -o -name "*~" -o -name ".DS_Store" \)
```

**Screenshot/reference images (non-project):**
```bash
find /path/to/project -maxdepth 1 -type f \( -name "*.png" -o -name "*.jpg" -o -name "*.jpeg" -o -name "*.gif" \)
```

**Build output directories:**
```bash
ls -la /path/to/project/.next /path/to/project/out2>/dev/null
```

### 2. Check References

For each candidate file, verify it's not referenced anywhere:
```bash
grep -r "filename" /path/to/project --include="*.js" --include="*.jsx" --include="*.ts" --include="*.tsx" --include="*.json" -l
```

### 3. Remove Safely
Always ask before deleting. If confirmed, remove the file. 

Only delete files that:
- Are not referenced by any other source file
- Are not part of the build output (node_modules, .next, out)
- Are clearly temporary (screenshots, temp HTML, scraper scripts)

**Safe to remove examples:**
- `.DS_Store` files
- Screenshot/reference images from design discussions
- Standalone scraper scripts (`scrape_*.js`)
- Temp data files (`*_temp.json`, `*.bak`)
- Isolated HTML files (`welfare_page1.html`)

**Never remove:**
- `node_modules/` — dependencies
- `.next/` or `out/` — only if you want to rebuild from scratch
- Source files (`app/`, `components/`, `styles/`, `public/`)
- Config files (`package.json`, `tsconfig.json`, `next.config.js`)