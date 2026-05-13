# Lab14 Documentation Index

Энэ folder дотор Lab14 API Testing project-ын дэлгэрэнгүй баримтжуулалт байгаа.

## 📚 Баримт Файлууд

### [CODE_WALKTHROUGH.md](CODE_WALKTHROUGH.md)
**Сэдэв:** Ашигласан test scripts, request chaining, pre-request scripts-ын жишээ

**Агуулга:**
- Request бүлэглэл болон URL-ууд
- Request chaining жишээ (3 step)
- Pre-request script - random data үүсгэлт
- PUT, PATCH, DELETE test scripts
- Negative test (404) жишээ
- Assertion types покрытие (43+ assertions)
- Key patterns - variable chaining, nested object validation
- Test metrics table

**Ашиглах үе:**
- Test scripts ойлгомжгүй байхад
- Assertion pattern суджахад
- Request chaining хэрхэн ажилладаг сурахад

---

## 📖 Root-ийн Баримт Файлууд

### [README.md](../README.md)
- Quick start guide
- Collection highlights
- Local ажиллуулах зааваруудал
- GitHub Actions CI/CD
- Troubleshooting

### [REFLECTION.md](../REFLECTION.md)
- Lab reflection & analysis
- 5 асуултын хариулт:
  1. Аль assertion хамгийн үнэ цэнэтэй?
  2. Negative test жишээ?
  3. Postman vs Newman ялгаа?
  4. Token/secret удирдлага?
  5. API эмзэг цэгүүд?

### [CONTRIBUTING.md](../CONTRIBUTING.md)
- Code style guide
- Adding new requests
- Extending scripts
- Commit guidelines
- Pull request template

---

## 🛠️ Scripts Документация

### [scripts/README.md](../scripts/README.md)
- validate-env.js - environment file validator
- postman-test-patterns.js - reusable test patterns
- Adding new scripts tutorial

---

## 📁 Project Structure

```
lab14/
├── docs/                    # ← You are here
│   ├── INDEX.md            # This file
│   └── CODE_WALKTHROUGH.md # Detailed code examples
├── scripts/
│   ├── validate-env.js
│   ├── postman-test-patterns.js
│   └── README.md
├── postman/
│   ├── collection.json     # 8 requests, 43+ assertions
│   ├── env.dev.json
│   ├── env.ci.json
│   ├── env.staging.json
│   └── env.prod.json
├── .github/workflows/
│   └── api-tests.yml
├── partA/
│   ├── SETUP.md
│   └── screenshot.png
├── reports/                # Generated test reports
├── package.json            # npm scripts
├── Makefile                # Convenience commands
├── .gitignore
├── .editorconfig
├── README.md               # Main guide
├── REFLECTION.md           # Lab analysis
└── CONTRIBUTING.md         # Developer guide
```

---

## 🚀 Quick Navigation

### I want to...

**...ойлгохyүн test scripts ажилладаг**
1. [CODE_WALKTHROUGH.md](CODE_WALKTHROUGH.md) → "Request Chaining" хэсэг
2. [CODE_WALKTHROUGH.md](CODE_WALKTHROUGH.md) → "Assertion Types Coverage" table

**...сурах pre-request script ашиглахыг**
1. [CODE_WALKTHROUGH.md](CODE_WALKTHROUGH.md) → "Pre-Request Script (Data Generation)"
2. [scripts/postman-test-patterns.js](../scripts/postman-test-patterns.js) → "PATTERN 9"

**...шинэ request нэмэх**
1. [CONTRIBUTING.md](../CONTRIBUTING.md) → "Adding New Test Requests"
2. [scripts/postman-test-patterns.js](../scripts/postman-test-patterns.js) → Copy pattern templates

**...ажиллуулах локал тест**
1. [README.md](../README.md) → "Quick Start"
2. `make test` эсвэл `npm run test`

**...GitHub Actions CI/CD ойлгохуүн**
1. [README.md](../README.md) → "GitHub Actions CI/CD"
2. `.github/workflows/api-tests.yml` файл үзэх

**...token/secret удирдах**
1. [REFLECTION.md](../REFLECTION.md) → "Question 4"
2. [README.md](../README.md) → "Secret/Environment Management"

**...API өөрчлөгдвөл яах вэ**
1. [REFLECTION.md](../REFLECTION.md) → "Question 5"
2. [CODE_WALKTHROUGH.md](CODE_WALKTHROUGH.md) → "Key Patterns Used"

---

## 📊 Test Summary

| Metric | Value |
|--------|-------|
| Total Requests | 8 |
| Request Types | GET, POST, PUT, PATCH, DELETE |
| Total Assertions | 43+ |
| Assertion Types | 5+ (status, time, header, schema, business logic) |
| Negative Tests | 1 (404) |
| Chained Requests | 3 |
| Pre-Request Scripts | 1 |
| Error Cases Covered | 1 |
| Newman Pass Rate | 100% ✅ |

---

## 🔑 Key Concepts

### Request Chaining
Нэг request-ийн response-оос дараагийн request-д зориулсан хувьсагч авах.

**Example:**
```
GET /users → firstUserId → GET /users/{{firstUserId}} → GET /users/{{firstUserId}}/posts
```

**Reference:** [CODE_WALKTHROUGH.md](CODE_WALKTHROUGH.md) → "Request Chaining Жишээ"

### Pre-Request Script
Request явуулахаас өмнө random буюу dynamic data үүсгэх.

**Example:** Timestamp + random title/body
```javascript
const ts = Date.now();
pm.environment.set("randomTitle", `lab14-title-${ts}`);
```

**Reference:** [CODE_WALKTHROUGH.md](CODE_WALKTHROUGH.md) → "Pre-Request Script (Data Generation)"

### Assertion Coverage
5 төрлийн assertion ашиглан comprehensive test покрытие.

| Type | Example |
|------|---------|
| Status Code | `pm.response.to.have.status(200)` |
| Response Time | `pm.response.responseTime < 2000` |
| Headers | `Content-Type: application/json` |
| JSON Schema | `.to.have.property("id")` |
| Business Logic | `email.includes("@")`, `userId match` |

**Reference:** [CODE_WALKTHROUGH.md](CODE_WALKTHROUGH.md) → "Assertion Types Coverage"

---

## 🧪 Running Tests

### Local Development
```bash
# Quick test
npm run test

# With HTML report
npm run test:report

# Validate environments first
npm run validate:env
```

### Using Makefile
```bash
make test              # Quick test
make test-report       # Generate HTML
make test-all          # All tests
make clean             # Remove reports
```

### GitHub Actions (CI)
Auto-triggered on push/PR to main branch.

---

## 💡 Best Practices

1. **One assertion per test** - Easy to read reports
2. **Describe test names clearly** - "Status is 200" vs just "Status"
3. **Validate contract + values** - Both schema and business logic
4. **Test error paths** - Not just happy path
5. **Use pre-request scripts** - Auto-generate test data
6. **Chain requests** - Extract IDs from responses
7. **Use environment variables** - No hardcoded URLs/tokens
8. **Set reasonable timeouts** - Performance baseline
9. **Validate headers** - Check content types
10. **Log data in Newman** - Console output for debugging

---

## 📞 Help & Support

**For specific code examples:**
→ [CODE_WALKTHROUGH.md](CODE_WALKTHROUGH.md)

**For general setup:**
→ [README.md](../README.md)

**For extending project:**
→ [CONTRIBUTING.md](../CONTRIBUTING.md)

**For test patterns:**
→ [scripts/postman-test-patterns.js](../scripts/postman-test-patterns.js)

**For reflection & analysis:**
→ [REFLECTION.md](../REFLECTION.md)

---

## 📝 Last Updated

May 13, 2026

---

**Happy Testing! 🚀**
