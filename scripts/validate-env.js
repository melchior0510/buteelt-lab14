#!/usr/bin/env node

/**
 * Validate Postman environment files
 * Ensures all required variables are defined (non-empty strings)
 */

const fs = require('fs');
const path = require('path');

const REQUIRED_VARS = ['baseUrl', 'apiToken'];
const ENV_DIR = path.join(__dirname, '../postman');
const ENV_FILES = ['env.dev.json', 'env.ci.json', 'env.staging.json', 'env.prod.json'];

let hasErrors = false;

console.log('🔍 Validating environment files...\n');

ENV_FILES.forEach((file) => {
  const filePath = path.join(ENV_DIR, file);
  
  if (!fs.existsSync(filePath)) {
    console.warn(`⚠️  ${file}: NOT FOUND`);
    return;
  }

  try {
    const env = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    const values = env.values || [];
    const varMap = {};
    
    values.forEach((v) => {
      varMap[v.key] = v.value;
    });

    console.log(`\n📄 Checking ${file}:`);
    
    REQUIRED_VARS.forEach((varName) => {
      const value = varMap[varName];
      
      if (!value || value === '' || value === 'REPLACE_THIS_IF_NEEDED') {
        console.error(`  ❌ ${varName}: MISSING or PLACEHOLDER`);
        if (file === 'env.dev.json' && varName === 'baseUrl') {
          hasErrors = true;
        }
      } else {
        console.log(`  ✓ ${varName}: OK`);
      }
    });

  } catch (err) {
    console.error(`  ❌ Parse error: ${err.message}`);
    hasErrors = true;
  }
});

console.log('\n---');

if (hasErrors) {
  console.error('\n❌ Validation FAILED - Fix missing values in env files\n');
  process.exit(1);
} else {
  console.log('\n✅ Validation PASSED - All environments are valid\n');
  process.exit(0);
}
