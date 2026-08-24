import fs from 'fs';

const filePath = 'E:/web/web37/src/lib/data/products.ts';
let content = fs.readFileSync(filePath, 'utf8');

// The issue is unescaped single quotes inside single-quoted strings
// In TS, single-quoted strings need \' for literal single quotes
// The product data has values like: description: 'Whether you're an electrician...'
// Need to fix to: description: 'Whether you\'re an electrician...'

// Strategy: find all string values that are single-quoted and escape internal quotes
// We need to be careful not to break the TS structure

// Simple approach: find lines with description: '...' and fix apostrophes
const lines = content.split('\n');
let fixedLines = [];
let inFixCount = 0;

for (let i = 0; i < lines.length; i++) {
  let line = lines[i];
  
  // Check for description, title fields with unescaped apostrophes
  // Pattern: field: 'value with unescaped ' inside'
  const fieldPattern = /^(.*?:\s*)'(.*)'(,?)$/;
  const match = line.match(fieldPattern);
  if (match) {
    const prefix = match[1];
    let value = match[2];
    const suffix = match[3];
    
    // Check if value contains unescaped single quotes
    // A value like "Whether you're an" has an unescaped ' 
    // We need to escape them
    // But the value itself is delimited by '...' so internal ' need escaping
    
    // Count unescaped single quotes
    // If there are more than 0 unescaped ' in the value, escape them
    if (value.includes("'") && !value.includes("\\'")) {
      // Escape all single quotes
      value = value.replace(/'/g, "\\'");
      line = `${prefix}'${value}'${suffix}`;
      inFixCount++;
    } else if (value.includes("'")) {
      // Already has some escaped, check for unescaped ones
      // This is trickier - let's just escape any ' that isn't already escaped
      value = value.replace(/(?<!\\)'/g, "\\'");
      line = `${prefix}'${value}'${suffix}`;
      inFixCount++;
    }
  }
  
  fixedLines.push(line);
}

fs.writeFileSync(filePath, fixedLines.join('\n'), 'utf8');
console.log(`Fixed ${inFixCount} lines with apostrophe issues`);
