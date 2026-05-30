const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;
  
  // Revert cqh to dvh
  content = content.replace(/(\d+)cqh/g, '$1dvh');
  
  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Reverted ${filePath}`);
  }
}

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walkDir(fullPath);
    } else if (fullPath.endsWith('.css') || fullPath.endsWith('.ts') || fullPath.endsWith('.tsx')) {
      replaceInFile(fullPath);
    }
  }
}

walkDir('/Users/ataerdal/Desktop/hersey/wedding/src/app');
walkDir('/Users/ataerdal/Desktop/hersey/wedding/src/themes');
walkDir('/Users/ataerdal/Desktop/hersey/wedding/src/components/invitation');

console.log("Done reverting cqh to dvh.");
