const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;
  
  // Replace vw with cqw (only when preceded by a number)
  content = content.replace(/(\d+)vw/g, '$1cqw');
  
  // Replace vh with cqh
  content = content.replace(/(\d+)vh/g, '$1cqh');
  
  // Replace dvh with cqh
  content = content.replace(/(\d+)dvh/g, '$1cqh');
  
  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${filePath}`);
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

console.log("Done replacing units.");
