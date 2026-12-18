const fs = require('fs');
const path = require('path');

const directoriesToScan = ['d:/zip/app', 'd:/zip/components'];

const replacements = [
  // Text darks to slate-800
  { regex: /text-\[#081C46\]/g, replacement: 'text-slate-800' },
  { regex: /text-\[#081B4B\]/g, replacement: 'text-slate-800' },
  { regex: /text-\[#071126\]/g, replacement: 'text-slate-800' },

  // Text grays to slate-500
  { regex: /text-\[#5A6A85\]/g, replacement: 'text-slate-500' },
  { regex: /text-\[#475569\]/g, replacement: 'text-slate-500' },

  // Text blues to blue-600
  { regex: /text-\[#2962FF\]/g, replacement: 'text-blue-600' },
  { regex: /text-\[#2563EB\]/g, replacement: 'text-blue-600' },
  { regex: /text-\[#2F6BFF\]/g, replacement: 'text-blue-600' },

  // Border darks to slate-800
  { regex: /border-\[#081C46\]/g, replacement: 'border-slate-800' },
  { regex: /border-\[#081B4B\]/g, replacement: 'border-slate-800' },

  // Border blues to blue-600
  { regex: /border-\[#2962FF\]/g, replacement: 'border-blue-600' },
  { regex: /border-\[#2563EB\]/g, replacement: 'border-blue-600' },
  { regex: /border-\[#2F6BFF\]/g, replacement: 'border-blue-600' },

  // Background darks to slate-800 (we will fix the large ones manually later)
  { regex: /bg-\[#081C46\]/g, replacement: 'bg-slate-800' },
  { regex: /bg-\[#081B4B\]/g, replacement: 'bg-slate-800' },
  { regex: /bg-\[#071126\]/g, replacement: 'bg-slate-800' },

  // Background blues to blue-600
  { regex: /bg-\[#2962FF\]/g, replacement: 'bg-blue-600' },
  { regex: /bg-\[#2563EB\]/g, replacement: 'bg-blue-600' },
  { regex: /bg-\[#2F6BFF\]/g, replacement: 'bg-blue-600' },

  // Background lights to slate-50
  { regex: /bg-\[#F4F7FD\]/g, replacement: 'bg-slate-50' },
  { regex: /bg-\[#F8FAFF\]/g, replacement: 'bg-slate-50' },
  { regex: /bg-\[#EEF4FF\]/g, replacement: 'bg-slate-100' },

  // Handle opacities like text-[#081C46]/60
  // e.g. if we have text-[#081C46]/60, the above regex WON'T match if it's strictly the exact string, but it DOES match the first part! 
  // Wait, `text-[#081C46]` in `text-[#081C46]/60` WILL match! And it will become `text-slate-800/60`. This is perfect.
  
  // Gradients darks
  { regex: /from-\[#081C46\]/g, replacement: 'from-slate-800' },
  { regex: /from-\[#081B4B\]/g, replacement: 'from-slate-800' },
  { regex: /to-\[#081C46\]/g, replacement: 'to-slate-800' },
  { regex: /to-\[#081B4B\]/g, replacement: 'to-slate-800' },
];

function processFile(filePath) {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let originalContent = content;

    replacements.forEach(({ regex, replacement }) => {
      content = content.replace(regex, replacement);
    });

    if (content !== originalContent) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Updated: ${filePath}`);
    }
  }
}

function scanDirectory(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      scanDirectory(fullPath);
    } else {
      processFile(fullPath);
    }
  }
}

directoriesToScan.forEach(scanDirectory);
console.log('Color replacement complete.');
