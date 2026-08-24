import fs from 'fs';

const filePath = 'E:/web/web37/src/lib/data/products.ts';
let content = fs.readFileSync(filePath, 'utf8');

// Strategy: find all single-quoted string values and escape internal apostrophes
// We need to handle patterns like: field: 'value with ' inside',
// The issue is unescaped ' inside single-quoted strings

// Find all string literals that are single-quoted
// Pattern: '...' where ... may contain unescaped '
// We need to find the outermost quotes and escape inner ones

const lines = content.split('\n');
let fixedCount = 0;

for (let i = 0; i < lines.length; i++) {
  let line = lines[i];
  
  // Match patterns like:  field: 'value',  or  field: 'value'
  // where the value might contain unescaped single quotes
  const fields = ['description', 'title', 'features'];
  
  for (const field of fields) {
    // Look for: field: '...' at start of value, ending with ', or '
    const prefix = `    ${field}: '`;
    if (line.includes(prefix)) {
      const startIdx = line.indexOf(prefix) + prefix.length;
      // Find the end: last ' before optional , or end of line
      // But we need to be careful - the ' could be part of the value
      
      // Find the actual end of the string value
      // The string ends at the last ' that is followed by , or , or end of line
      const afterStart = line.substring(startIdx);
      // Find last occurrence of ',  or ' at end
      let endIdx = -1;
      // Look for ',  pattern (quote comma) or just ' at end of line
      const commaMatch = afterStart.lastIndexOf("',");
      const endMatch = afterStart.endsWith("'") ? afterStart.length - 1 : -1;
      
      if (commaMatch >= 0) {
        endIdx = commaMatch;
      } else if (endMatch >= 0) {
        endIdx = endMatch;
      } else {
        continue;
      }
      
      // Extract the value
      let value = afterStart.substring(0, endIdx);
      
      // Check for unescaped single quotes
      // An escaped quote is \' - we need to find ' that are NOT preceded by \
      if (value.includes("'")) {
        // Escape all single quotes that are not already escaped
        let newValue = value.replace(/(?<!\\)'/g, "\\'");
        if (newValue !== value) {
          // Reconstruct the line
          const before = line.substring(0, startIdx);
          const after = afterStart.substring(endIdx);
          lines[i] = before + newValue + after;
          fixedCount++;
        }
      }
    }
  }
}

fs.writeFileSync(filePath, lines.join('\n'), 'utf8');
console.log(`Fixed ${fixedCount} lines with apostrophe issues`);
