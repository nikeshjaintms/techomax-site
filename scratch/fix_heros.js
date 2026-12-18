const fs = require('fs');
const path = require('path');

const filesToFix = [
  'd:/zip/components/Hero.tsx',
  'd:/zip/components/about/AboutHero.tsx',
  'd:/zip/components/career\CareerHero.tsx',
  'd:/zip/components/contact/ContactHero.tsx',
  'd:/zip/components/services/ServicesHero.tsx',
  'd:/zip/components/technology/TechHero.tsx',
  'd:/zip/components/services/WebsiteDevelopmentPage.tsx',
  'd:/zip/components/services/ProductDesignPage.tsx',
  'd:/zip/components/services/QualityAssurancePage.tsx',
  'd:/zip/components/services/MobileAppDevelopmentPage.tsx',
  'd:/zip/components/technology/TechArchitectureFlow.tsx',
  'd:/zip/components/technology/TechInnovationSection.tsx',
  'd:/zip/components/career/CareerCTA.tsx',
  'd:/zip/components/career/CareerHero.tsx'
];

const replacements = [
  { regex: /bg-slate-800/g, replacement: 'bg-slate-50' },
  { regex: /text-white\/80/g, replacement: 'text-slate-600' },
  { regex: /text-white\/70/g, replacement: 'text-slate-600' },
  { regex: /text-white\/60/g, replacement: 'text-slate-500' },
  { regex: /text-white\/50/g, replacement: 'text-slate-500' },
  { regex: /text-white/g, replacement: 'text-slate-800' },
  { regex: /bg-white\/5/g, replacement: 'bg-white' },
  { regex: /bg-white\/10/g, replacement: 'bg-white' },
  { regex: /bg-white\/20/g, replacement: 'bg-slate-100' },
  { regex: /border-white\/10/g, replacement: 'border-slate-200' },
  { regex: /border-white\/20/g, replacement: 'border-slate-200' },
];

filesToFix.forEach(filePath => {
  const normPath = path.normalize(filePath);
  if (fs.existsSync(normPath)) {
    let content = fs.readFileSync(normPath, 'utf8');
    let originalContent = content;

    replacements.forEach(({ regex, replacement }) => {
      content = content.replace(regex, replacement);
    });

    if (content !== originalContent) {
      fs.writeFileSync(normPath, content, 'utf8');
      console.log(`Fixed Hero: ${normPath}`);
    }
  }
});
console.log('Hero sections fixed.');
