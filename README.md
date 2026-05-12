# BIE-DAALT-14: Integration & API Testing (Postman + Newman)

Энэ repository нь F.CSM311 хичээлийн Lab14-ийн шаардлагын дагуу бэлтгэсэн API тестийн ажил юм.

## Ашигласан API
- API: `JSONPlaceholder`
- Base URL: `https://jsonplaceholder.typicode.com`
- Auth: Шаардлагагүй

## Repository бүтэц
```text
bie-daalt-14/
├── README.md
├── partA/
│   ├── SETUP.md
│   └── screenshot.png
├── postman/
│   ├── collection.json
│   ├── env.dev.json
│   ├── env.staging.json
│   ├── env.prod.json
│   └── env.ci.json
├── .github/
│   └── workflows/
│       └── api-tests.yml
├── reports/
│   └── api.html
└── REFLECTION.md
```

## Collection дотор юу байгаа вэ
- Нийт `8` request
- Бүх URL нь `{{baseUrl}}` хувьсагч ашигласан
- Folder бүлэглэл: `Users`, `Posts`, `Errors`
- Environment: `dev`, `staging`, `prod` (+ `ci`)
- Chained request: `GET Users List` -> `firstUserId` -> `GET User By Chained ID`, `GET Posts By User (Chained)`
- Pre-request script: `POST Create Post` дээр random өгөгдөл + timestamp үүсгэнэ
- Assertion: `15+` (status, latency, header, schema/property, type, business rule)
- Negative test: `GET Missing User (404)`

## Local ажиллуулах заавар
1. Node.js 20+ суусан эсэхийг шалгана:
   ```bash
   node -v
   npm -v
   ```
2. Newman суулгана:
   ```bash
   npm install -g newman newman-reporter-htmlextra
   ```
3. Тест ажиллуулна:
   ```bash
   newman run postman/collection.json -e postman/env.dev.json
   ```
4. HTML report гаргана:
   ```bash
   newman run postman/collection.json -e postman/env.dev.json \
     --reporters cli,htmlextra \
     --reporter-htmlextra-export reports/api.html
   ```

## CI (GitHub Actions)
Push эсвэл Pull Request хийх бүрд:
- `postman/collection.json` болон `postman/env.ci.json` ашиглан Newman ажиллана
- `reports/api.html` ба `reports/api.xml` үүсгээд artifact болгон upload хийнэ

Workflow файл: `.github/workflows/api-tests.yml`

## Secret/Token удирдлага
JSONPlaceholder нь token шаарддаггүй. Гэсэн ч env файлд `apiToken=REPLACE_THIS_IF_NEEDED` placeholder үлдээсэн.

Хэрэв token-той API руу шилжүүлэх бол:
1. `env.dev.json` дотор real token-оо локал орчинд тохируулна
2. GitHub дээр `Settings -> Secrets and variables -> Actions` дотор secret үүсгэнэ
3. `env.ci.json` дотор placeholder ашиглаж, workflow дээр орлуулалт хийж хэрэглэнэ
