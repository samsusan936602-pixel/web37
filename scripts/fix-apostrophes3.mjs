import fs from 'fs';

const filePath = 'E:/web/web37/src/lib/data/products.ts';
let content = fs.readFileSync(filePath, 'utf8');

// Fix ALL single-quoted strings that contain unescaped apostrophes
// The issue: strings like 'Wiha's TerminatorBlue' break TS parsing
// We need to escape ' to \' inside single-quoted strings

// Strategy: process line by line, find string literals and fix them
const lines = content.split('\n');
let fixedCount = 0;

for (let i = 0; i < lines.length; i++) {
  let line = lines[i];
  
  // Skip import lines and comments
  if (line.trim().startsWith('//') || line.trim().startsWith('import ')) continue;
  
  // Find all single-quoted string values on this line
  // Pattern: 'value' where value may contain unescaped '
  // We look for patterns like: field: '...' or just '...' (array elements)
  
  // Match: starts with whitespace + ' , or after : or , or [ there's a '
  // Replace unescaped ' inside string values with \'
  
  // Simple approach: find all ' that are not at start/end of a string and not already escaped
  // A string starts with ' after : , [ or whitespace+'
  // A string ends with ' before , ] } or end of line
  
  // More robust: match string literals with regex
  // Pattern: '([^'\\]*(?:\\.[^'\\]*)*)' matches a properly escaped single-quoted string
  // We need to find BROKEN strings and fix them
  
  // Alternative: find 'word's patterns and escape them
  // Common patterns: Wiha's, user's, you're, it's, don't, won't, can't, isn't, etc.
  
  // Replace common apostrophe patterns
  const apostrophePatterns = [
    /\bWiha's\b/g, /\buser's\b/g, /\byou're\b/g, /\bit's\b/g, /\bdon't\b/g,
    /\bwon't\b/g, /\bcan't\b/g, /\bisn't\b/g, /\baren't\b/g, /\bwasn't\b/g,
    /\bweren't\b/g, /\bhasn't\b/g, /\bhaven't\b/g, /\bhadn't\b/g,
    /\bdoesn't\b/g, /\bdidn't\b/g, /\bcouldn't\b/g, /\bwouldn't\b/g,
    /\bshouldn't\b/g, /\bmustn't\b/g, /\blet's\b/g, /\bthat's\b/g,
    /\bthere's\b/g, /\bhere's\b/g, /\bwhat's\b/g, /\bwho's\b/g,
    /\bhow's\b/g, /\bmanufacturer's\b/g, /\bcompany's\b/g, /\bbrand's\b/g,
    /\bproduct's\b/g, /\bcustomer's\b/g, /\btool's\b/g, /\bworker's\b/g,
    /\bFixCraft's\b/g, /\bcraftsman's\b/g, /\bowner's\b/g,
  ];
  
  // Also catch any remaining unescaped apostrophes in string context
  // Pattern: letter + ' + letter (like Wiha's, tool's)
  // But NOT at string boundaries (start/end)
  
  // First, fix known patterns
  let newLine = line;
  for (const pattern of apostrophePatterns) {
    newLine = newLine.replace(pattern, (match) => match.replace("'", "\\'"));
  }
  
  // Then catch any remaining word'word patterns inside strings
  // Only do this if the line contains string literals
  if (newLine !== line) {
    lines[i] = newLine;
    fixedCount++;
    continue;
  }
  
  // Check for any remaining unescaped apostrophes in string context
  // Look for patterns like: '...word's word...' where the ' in word's is unescaped
  // This is tricky - we need to find ' that are:
  // 1. Inside a string literal (between opening ' and closing ')
  // 2. Not already escaped (not preceded by \)
  // 3. Not the opening or closing quote
  
  // Simple heuristic: if a line has an odd number of unescaped ', there's a problem
  const unescapedQuotes = (line.match(/(?<!\\)'/g) || []).length;
  if (unescapedQuotes > 2 && unescapedQuotes % 2 === 1) {
    // This line has an odd number of quotes - likely a broken string
    // Try to fix by escaping internal apostrophes
    // Find the first ' (opening) and last ' (closing) and escape everything in between
    const firstQuote = line.indexOf("'");
    const lastQuote = line.lastIndexOf("'");
    if (firstQuote >= 0 && lastQuote > firstQuote) {
      const before = line.substring(0, firstQuote + 1);
      const middle = line.substring(firstQuote + 1, lastQuote);
      const after = line.substring(lastQuote);
      // Escape all unescaped ' in the middle
      const fixedMiddle = middle.replace(/(?<!\\)'/g, "\\'");
      lines[i] = before + fixedMiddle + after;
      fixedCount++;
    }
  }
}

fs.writeFileSync(filePath, lines.join('\n'), 'utf8');
console.log(`Fixed ${fixedCount} lines with apostrophe issues`);
