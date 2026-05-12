# Lab 14 Setup (Part A)

## Сонгосон API
- API нэр: `JSONPlaceholder`
- Вэбсайт: `https://jsonplaceholder.typicode.com`
- Товч тайлбар: Хуурамч (mock) REST API бөгөөд API integration болон automated test хийхэд тохиромжтой.

## Base URL
- `{{baseUrl}} = https://jsonplaceholder.typicode.com`

## Environment тохиргоо
- `dev`: `baseUrl=https://jsonplaceholder.typicode.com` (идэвхтэй ашигласан)
- `staging`: `baseUrl` placeholder (дараа өргөтгөхөд)
- `prod`: `baseUrl` placeholder (дараа өргөтгөхөд)

## Authentication
- JSONPlaceholder нь authentication шаардахгүй.
- Тиймээс энэ лабораторид `Authorization` header заавал хэрэглэхгүй.

## Endpoint-ууд (энэ collection-д ашигласан)
- `GET /users`
- `GET /users/{id}`
- `GET /users/{id}/posts`
- `POST /posts`
- `PUT /posts/{id}`
- `PATCH /posts/{id}`
- `DELETE /posts/{id}`

## Rate Limit / Анхаарах зүйлс
- Нээлттэй public API тул production өгөгдөл биш.
- `POST/PUT/PATCH/DELETE` хүсэлтүүд нь mock behavior-той (байнгын хадгалалт хийхгүй).
- Тестүүдийг илүү тогтвортой болгохын тулд deterministic assertion ашигласан.
