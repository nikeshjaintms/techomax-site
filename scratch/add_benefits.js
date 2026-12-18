const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'data', 'ai-services.ts');
let content = fs.readFileSync(filePath, 'utf8');

const newBenefits = `    benefits: [
      { title: "Seamless Scalability", description: "Engineered to effortlessly scale alongside your enterprise data footprint without performance degradation." },
      { title: "Enterprise-Grade Security", description: "Built with military-grade encryption and strict compliance standards to protect your sensitive corporate assets." },`;

content = content.replace(/    benefits: \[/g, newBenefits);

fs.writeFileSync(filePath, content, 'utf8');
console.log("Successfully updated all benefits arrays.");
