# REFLECTION (Lab14)

## 1. Аль assertion хамгийн үнэ цэнэтэй байсан бэ? Яагаад?
Надад хамгийн үнэ цэнэтэй санагдсан assertion бол status code + contract property хосолсон шалгалт байсан. Зөвхөн `200` ирлээ гээд API зөв ажиллаж байна гэж дүгнэхэд эрт байдаг. Жишээ нь `GET User By Chained ID` дээр `200` ирсэн ч `id`, `email` property байхгүй эсвэл data type буруу бол хэрэглэгчийн UI болон дараагийн integration тасалдах эрсдэлтэй. Тиймээс `pm.response.to.have.status(...)` дээр нэмээд `pm.expect(data).to.have.property(...)`, `pm.expect(data.id).to.be.a("number")` гэх contract-ийн шалгалт хамгийн их хамгаалалт өгсөн. Энэ нь endpoint “амьд” байгаа эсэхээс гадна “ашиглахад бэлэн” эсэхийг баталгаажуулж өгдөг.

## 2. Negative test-ийн жишээ, яг ямар алдаа олох вэ?
`GET /users/999999` request-ийг negative case болгон ашигласан. Энд бид зориуд байхгүй id асууж `404` буцаж ирэх ёстой гэж contract тогтоосон. Энэ тестээр дараах төрлийн алдааг илрүүлнэ:
- Сервер буруу routing хийж `200` буцаах
- Алдааны оронд `500` буцааж backend exception нуух
- Error path дээр content-type буруу өгөх
- “Not found” нөхцөлд хүсээгүй body буцааж мэдээлэл задруулах
Өөрөөр хэлбэл, зөвхөн happy path биш, алдааны зам тогтвортой эсэхийг хамгаалж байгаа тест. Production дээр хамгийн их асуудал гардаг хэсэг нь ихэнхдээ энэ алдааны зам байдаг болохоор negative тест нь заавал байх ёстой гэж дүгнэсэн.

## 3. Postman дээр pass байсан тест Newman дээр fail болсон уу? Яагаад?
Эхний хувилбарт зарим latency assertion-ийг хэт хатуу (`< 500ms`) тавихад Newman дээр network нөхцөлөөс шалтгаалж үе үе fail болж байсан. Postman desktop дээр гараар нэг нэгээр нь ажиллуулахад pass байсан ч, Newman дээр дараалсан болон CI орчинд ажиллах үед jitter нэмэгдсэн. Үүнийг засахын тулд threshold-оо бодитой болгож `< 2000ms` болгосон. Бас environment variable эхлээгүй үед chain request fail болох эрсдэл байсан тул эхний request дээр хувьсагчийг тодорхой set хийдэг болгож тогтворжуулсан. Энэ туршлагаас “локал нэг удаагийн pass” ба “CI дээр тогтвортой pass” хоёр өөр зорилт гэдгийг ойлгосон.

## 4. Token/secret-ийг хэрхэн зохицуулсан бэ?
JSONPlaceholder нь auth шаарддаггүй тул real secret ашиглаагүй. Гэхдээ зөв дадал хэвшүүлэх зорилгоор `env.dev.json`, `env.ci.json` дотор `apiToken`-ийг `REPLACE_THIS_IF_NEEDED` placeholder хэлбэрээр үлдээсэн. Ингэснээр дараа token-той API руу шилжихэд шууд secret management загвар бэлэн байна. Ерөнхий зарчим: real token-ийг repository руу commit хийхгүй, local env эсвэл CI secret store-д хадгална, collection дотор hardcode хийхгүй.

## 5. API өөрчлөгдвөл хамгийн эмзэг хэсэг аль нь вэ? Яаж бууруулах вэ?
Хамгийн эмзэг хэсэг нь response schema болон chained variable дээр тулгуурласан request-үүд. Жишээ нь `users` endpoint-ийн response бүтцээс `id` эсвэл `email` field өөрчлөгдвөл дараагийн chained request-үүд (жишээ нь `GET User By Chained ID`, `GET Posts By User`) шууд эвдэрнэ. Үүнийг бууруулахын тулд:
- Contract-ийг тодорхой property/type assertion-оор хамгаалах
- Нэг том integration тестийн оронд жижиг, фокус тестүүдэд хуваах
- Variable нэршлийг тогтвортой, ойлгомжтой баримтлах
- CI дээр push бүрт ажиллуулж regression-ийг эрт барих

Дүгнээд хэлбэл, API тестийн зорилго нь зөвхөн “fail/ pass” биш, харин integration-ийн эмзэг цэгүүдийг системтэй илрүүлэх, багт хурдан feedback өгөх процесс гэдгийг энэ даалгавраас ойлгосон.

