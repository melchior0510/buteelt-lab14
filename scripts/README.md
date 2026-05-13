# Scripts Directory

Helper scripts and utilities for Lab14 API Testing.

## Files

### `validate-env.js`
Validates Postman environment files to ensure required variables are properly configured.

**Usage:**
```bash
npm run validate:env
# or
node scripts/validate-env.js
```

**What it checks:**
- ✓ All environment files exist
- ✓ Required variables are present (`baseUrl`, `apiToken`)
- ✓ Variables are not empty or placeholders
- ✓ Valid JSON syntax

**Example output:**
```
🔍 Validating environment files...

📄 Checking env.dev.json:
  ✓ baseUrl: OK
  ✓ apiToken: OK

📄 Checking env.ci.json:
  ✓ baseUrl: OK
  ✓ apiToken: MISSING or PLACEHOLDER

✅ Validation PASSED
```

### `postman-test-patterns.js`
Reference guide with 13+ reusable test patterns and best practices for writing Postman tests.

**Usage:**
1. Open file in your editor
2. Copy relevant pattern to your test script
3. Customize for your specific request

**Patterns included:**
1. Status Code Validation
2. Response Time (Performance)
3. Header Validation
4. JSON Schema & Property Validation
5. Data Type Validation
6. Business Logic / Value Validation
7. Negative Tests (Error Handling)
8. Response Chaining
9. Pre-Request Script (Setup)
10. Conditional Logic in Tests
11. Logging for Debugging
12. Multiple Assertions in One Test
13. Array & Object Deep Validation

**Quick example:**

```javascript
// Copy from postman-test-patterns.js

// PATTERN: Status Code Validation
pm.test("Status code is 200", function () {
  pm.response.to.have.status(200);
});

// PATTERN: Header Validation
pm.test("Content-Type is application/json", function () {
  pm.expect(pm.response.headers.get("Content-Type")).to.include("application/json");
});
```

## How to Use Scripts in Your Workflow

### During Development
```bash
# Before pushing changes
npm run validate:env

# Before submitting assignment
npm run test:report
```

### In CI/CD (GitHub Actions)
```yaml
- name: Validate environments
  run: npm run validate:env

- name: Run tests
  run: npm run test:ci
```

## Adding New Scripts

To add a new utility script:

1. Create file in this directory: `scripts/new-script.js`
2. Add npm script to `package.json`:
   ```json
   "scripts": {
     "my-script": "node scripts/new-script.js"
   }
   ```
3. Use it: `npm run my-script`

### Template for new script:
```javascript
#!/usr/bin/env node

/**
 * Short description of what this script does
 */

const fs = require('fs');
const path = require('path');

// Your script logic here

console.log('✅ Script completed successfully!');
process.exit(0);

// On error:
// console.error('❌ Script failed');
// process.exit(1);
```

## Common Issues & Solutions

### "Command not found: validate-env"
```bash
# Make sure you've installed dependencies
npm install

# Then try again
npm run validate:env
```

### Permission denied
```bash
# On macOS/Linux
chmod +x scripts/*.js

# Try again
npm run validate:env
```

### Node not found
```bash
# Check Node.js is installed
node -v

# If not, install from https://nodejs.org
```

## References

- [Node.js fs module](https://nodejs.org/api/fs.html)
- [Node.js path module](https://nodejs.org/api/path.html)
- [Postman Scripts API](https://learning.postman.com/docs/writing-scripts/intro-to-scripts/)
