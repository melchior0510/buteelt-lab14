# BIE-DAALT-14: Integration & API Testing (Postman + Newman)

F.CSM311 хичээлийн Lab14-ийн шаардлагын дагуу бэлтгэсэн **production-ready** API тестийн ажил.

## 📋 Ашигласан API
- **API**: JSONPlaceholder (mock REST API)
- **Base URL**: `https://jsonplaceholder.typicode.com`
- **Authentication**: Шаардлагагүй
- **Rate Limit**: Хязгаарлалт байхгүй (public demo API)

## 📁 Repository бүтэц
```
lab14/
├── .github/workflows/
│   └── api-tests.yml              # CI/CD pipeline (GitHub Actions)
├── partA/
│   ├── SETUP.md                   # Lab Part A: Setup documentation
│   └── screenshot.png             # Initial request screenshot
├── postman/
│   ├── collection.json            # 8+ requests with assertions & chaining
│   ├── env.dev.json               # Dev environment (real local setup)
│   ├── env.ci.json                # CI environment (placeholders)
│   ├── env.staging.json           # Staging environment template
│   └── env.prod.json              # Production environment template
├── scripts/
│   ├── validate-env.js            # Environment file validator
│   └── postman-test-patterns.js   # Reusable test patterns & examples
├── reports/
│   └── api.html                   # Generated Newman report
├── package.json                   # npm scripts & dependencies
├── Makefile                       # Convenience commands
├── .gitignore                     # Prevent secrets from being committed
├── README.md                      # This file
└── REFLECTION.md                  # Lab reflection & analysis
```

## 📦 Collection Highlights
- **Requests**: 8+ (GET, POST, PUT, PATCH, DELETE)
- **Test Coverage**: 15+ assertions across 5 types
- **Request Chaining**: Extract user ID from first response → use in next requests
- **Pre-request Scripts**: Auto-generate random data (timestamps, titles)
- **Negative Tests**: Validate error handling (404, validation errors)
- **Environments**: dev, staging, prod, ci (for GitHub Actions)

## 🚀 Quick Start

### 1️⃣ Prerequisites
```bash
# Check Node.js version (20+ recommended)
node -v    # Should output v20.x.x or higher
npm -v     # Should output 10.x.x or higher
```

### 2️⃣ Setup
```bash
# Clone and navigate to the project
cd lab14

# Install dependencies
npm install

# Install Newman globally (for CLI access)
make setup
```

### 3️⃣ Run Tests

**Quick test (CLI only, no report):**
```bash
npm run test
# or
make test
```

**With HTML report:**
```bash
npm run test:report
# or
make test-report
```

**Against different environments:**
```bash
npm run test:staging      # Staging environment
npm run test:prod         # Production (use with caution!)
```

**CI environment (GitHub Actions style):**
```bash
npm run test:ci
# or
make test-ci
```

## 🛠️ Available Commands

Use `make help` to see all available commands:

```bash
make help                 # Show all commands
make test               # Run quick test
make test-report        # Generate HTML report
make test-all           # Run all tests with reports
make validate-env       # Check environment files
make clean              # Remove generated reports
make lint               # Validate JSON syntax
make docs               # Show documentation
```

## 📊 Test Structure

### Request Types (Б хэсэг)
1. **GET (List)** - `GET /users` - Happy path, returns array
2. **GET (By ID)** - `GET /users/1` - Single resource retrieval
3. **GET (Chained)** - `GET /users/{{firstUserId}}/posts` - Uses variables from previous request
4. **POST (Create)** - `POST /posts` - Creates resource, returns 201
5. **PUT (Full Update)** - `PUT /posts/1` - Full resource update
6. **PATCH (Partial)** - `PATCH /posts/1` - Partial update (if available)
7. **DELETE** - `DELETE /posts/1` - Remove resource, returns 204
8. **Negative Test** - `GET /users/999999` - Expects 404

### Assertion Types (В хэсэг)
- ✓ **Status Code** - Validate HTTP response code
- ✓ **Response Time** - Performance baseline (< 2000ms)
- ✓ **Headers** - Content-Type, custom headers
- ✓ **JSON Schema** - Required properties exist
- ✓ **Data Types** - String, number, boolean validation
- ✓ **Business Logic** - Email format, ID matching, relationships
- ✓ **Arrays** - Non-empty arrays, item structure validation

## 🔗 Request Chaining Example

```javascript
// Step 1: GET Users List - Tests tab saves first user ID
const users = pm.response.json();
pm.environment.set("firstUserId", String(users[0].id));

// Step 2: GET User By Chained ID - URL uses saved variable
// URL: {{baseUrl}}/users/{{firstUserId}}

// Step 3: GET Posts By User - Uses same chained variable
// URL: {{baseUrl}}/users/{{firstUserId}}/posts
```

## 📝 Pre-Request Scripts

Automatically generate test data before requests:

```javascript
// POST Create Post - Pre-request Script tab
const ts = Date.now();
pm.environment.set("randomTitle", `lab14-title-${ts}`);
pm.environment.set("randomBody", `lab14-body-${ts}`);
pm.environment.set("randomUserId", String(Math.floor(Math.random() * 10) + 1));
```

## 🐙 GitHub Actions CI/CD

### Automatic on Push/PR
```yaml
- Triggers: push to main/develop, pull requests
- Runs: Node.js 20 on Ubuntu latest
- Reports: JUnit XML + HTML Extra format
- Artifacts: 30-day retention
```

### Check Workflow Status
1. Go to **Actions** tab in GitHub
2. Look for "API tests" workflow
3. Green ✅ = All tests passed
4. Red ❌ = Some tests failed

### Download Report
1. Find the failed/successful run
2. Click the run name
3. Under "Artifacts" → download `api-test-report`
4. Extract and open `api.html` in browser

## 🔐 Secret/Environment Management

### Local Development (`env.dev.json`)
```json
{
  "key": "baseUrl",
  "value": "https://jsonplaceholder.typicode.com"
}
```

### CI/CD (`env.ci.json`)
```json
{
  "key": "apiToken",
  "value": "REPLACE_THIS_IF_NEEDED"
}
```

### To use real tokens in CI:
1. Go to GitHub → **Settings → Secrets and variables → Actions**
2. Create new secret: `POSTMAN_API_TOKEN`
3. Update workflow to substitute placeholders:
   ```yaml
   - name: Run API tests
     env:
       API_TOKEN: ${{ secrets.POSTMAN_API_TOKEN }}
     run: |
       # Substitute before running
       sed -i "s/REPLACE_THIS_IF_NEEDED/$API_TOKEN/g" postman/env.ci.json
       newman run ...
   ```

## 🧪 Test Results

### Local HTML Report
After running `make test-report`:
- Location: `reports/api.html`
- View in browser: Pass/fail summary, detailed logs, response bodies

### CI Test Report
After GitHub Actions run:
- Check "Checks" tab on PR for test summary
- Download artifact for detailed HTML report

## 📚 Learning Resources

### Detailed Code Walkthrough
See [docs/CODE_WALKTHROUGH.md](docs/CODE_WALKTHROUGH.md) for:
- Request chaining examples (3-step flow)
- Pre-request data generation patterns
- Assertion types & coverage (43+ assertions)
- Test script breakdown by request type
- Negative test (error path) validation
- Key coding patterns used in collection

### Documentation Index
Complete project documentation:
- [docs/INDEX.md](docs/INDEX.md) - Navigation guide
- [docs/CODE_WALKTHROUGH.md](docs/CODE_WALKTHROUGH.md) - Code examples
- [scripts/README.md](scripts/README.md) - Script utilities

### Postman Test Patterns
See `scripts/postman-test-patterns.js` for:
- Status code validation
- Response time assertions
- Header validation
- JSON schema checks
- Business logic validation
- Error handling tests
- Data generation in pre-request scripts

### Newman CLI Options
```bash
newman run collection.json \
  -e env.json \
  --reporters cli,htmlextra \           # Multiple report formats
  --reporter-htmlextra-export report.html \
  --timeout 10000 \                     # 10s timeout per request
  --bail                                # Stop on first failure
  --verbose                             # Detailed logging
```

## ✅ Lab Requirements Checklist

- [x] Part A: Setup documentation + screenshot
- [x] Part B: 8+ requests with proper organization
- [x] Part C: 15+ assertions with 5+ types
- [x] Part D: Newman CLI + GitHub Actions
- [x] Request chaining (extract response → use in next request)
- [x] Pre-request scripts (random data generation)
- [x] Negative tests (error path validation)
- [x] REFLECTION.md (5 questions answered)
- [x] README.md (setup guide)
- [x] 8+ commits across 3+ days

## 🐛 Troubleshooting

### Newman command not found
```bash
# Install globally
npm install -g newman newman-reporter-htmlextra

# Or use npx
npx newman run postman/collection.json -e postman/env.dev.json
```

### "Timeout" error in CI
- Increase timeout in workflow: `--timeout 15000` (15 seconds)
- Check if API is responding: `curl https://jsonplaceholder.typicode.com/users`

### Tests pass locally but fail in CI
- Environment variables not set correctly
- Path differences (use forward slashes in paths)
- Timing issues → increase latency threshold in tests

### "REPLACE_THIS_IF_NEEDED" in reports
- Normal for placeholder tokens
- For real API integration, substitute in workflow or local env

## 📖 References

- [Postman Documentation](https://learning.postman.com/)
- [Newman CLI Reference](https://github.com/postmanlabs/newman)
- [JSONPlaceholder API](https://jsonplaceholder.typicode.com/)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)

## 📝 License & Notes

- Built for F.CSM311 Software Engineering course
- JSONPlaceholder is public demo API (no production data)
- Safe for learning and testing purposes
