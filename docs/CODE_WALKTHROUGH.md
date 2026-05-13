# Lab14 - Collection Code Walkthrough

Ашигласан API test-ын **test scripts**, **pre-request scripts**, болон **request chaining**-ий жишээ.

## 📋 Дэлгэрэнгүй Код Анализ

### Request Бүлэглэл
```
Users/
  ├── GET Users List (Happy path + chaining setup)
  ├── GET User By Chained ID (Using saved userId)
  └── GET Posts By User (Chained request)

Posts/
  ├── POST Create Post (Pre-request: random data)
  ├── PUT Update Post (Full update + validation)
  ├── PATCH Update Post Title (Partial update)
  └── DELETE Post (Verify deletion)

Errors/
  └── GET Missing User (Negative test: 404)
```

---

## 🔗 Request Chaining Жишээ

### Step 1: GET Users List (Happy Path + Setup)

**Request:**
```
GET {{baseUrl}}/users
```

**Test Script:**
```javascript
// ✓ Validate status
pm.test("Status code is 200", function () {
  pm.response.to.have.status(200);
});

// ✓ Validate performance
pm.test("Response time is below 2000ms", function () {
  pm.expect(pm.response.responseTime).to.be.below(2000);
});

// ✓ Validate header
pm.test("Content-Type includes application/json", function () {
  pm.expect(pm.response.headers.get("Content-Type")).to.include("application/json");
});

// ✓ Validate payload structure
const users = pm.response.json();
pm.test("Payload is a non-empty array", function () {
  pm.expect(users).to.be.an("array");
  pm.expect(users.length).to.be.above(0);
});

// ✓ Validate first user structure
pm.test("First user has id and valid email", function () {
  pm.expect(users[0]).to.have.property("id");
  pm.expect(users[0].id).to.be.a("number");
  pm.expect(users[0]).to.have.property("email");
  pm.expect(users[0].email).to.be.a("string").and.to.include("@");
});

// ⛓️ CHAINING: Save for next request
pm.environment.set("firstUserId", String(users[0].id));
pm.environment.set("firstUserEmail", users[0].email);
```

**Assertions Count:**
- Status code: 1
- Response time: 1  
- Header: 1
- Schema/Array: 2
- Email validation: 1
- **Total: 6 assertions**

---

### Step 2: GET User By Chained ID (Using Variable)

**Request:**
```
GET {{baseUrl}}/users/{{firstUserId}}
```

**Test Script:**
```javascript
// ✓ Validate status
pm.test("Status code is 200", function () {
  pm.response.to.have.status(200);
});

// ✓ Validate performance
pm.test("Response time is below 2000ms", function () {
  pm.expect(pm.response.responseTime).to.be.below(2000);
});

// ✓ Get response
const user = pm.response.json();

// ✓ Validate chaining - user id matches saved variable
pm.test("User id matches chained variable", function () {
  pm.expect(user.id).to.eql(Number(pm.environment.get("firstUserId")));
});

// ✓ Validate user properties and types
pm.test("User has expected properties and types", function () {
  pm.expect(user).to.have.property("name");
  pm.expect(user).to.have.property("email");
  pm.expect(user.email).to.be.a("string").and.to.include("@");
});

// ✓ Validate header
pm.test("Content-Type includes application/json", function () {
  pm.expect(pm.response.headers.get("Content-Type")).to.include("application/json");
});
```

**Assertions Count:**
- Status code: 1
- Response time: 1
- Business logic (chaining match): 1
- Schema/properties: 2
- Email validation: 1
- Header: 1
- **Total: 7 assertions**

---

### Step 3: GET Posts By User (Nested Chaining)

**Request:**
```
GET {{baseUrl}}/users/{{firstUserId}}/posts
```

**Test Script:**
```javascript
// ✓ Validate status
pm.test("Status code is 200", function () {
  pm.response.to.have.status(200);
});

// ✓ Validate header
pm.test("Content-Type includes application/json", function () {
  pm.expect(pm.response.headers.get("Content-Type")).to.include("application/json");
});

// ✓ Validate performance
pm.test("Response time is below 2000ms", function () {
  pm.expect(pm.response.responseTime).to.be.below(2000);
});

// ✓ Get posts array
const posts = pm.response.json();

// ✓ Validate array structure
pm.test("Posts payload is non-empty array", function () {
  pm.expect(posts).to.be.an("array");
  pm.expect(posts.length).to.be.above(0);
});

// ✓ Validate relationship - posts belong to chained user
pm.test("First post belongs to chained user", function () {
  pm.expect(posts[0]).to.have.property("userId");
  pm.expect(Number(posts[0].userId)).to.eql(Number(pm.environment.get("firstUserId")));
  pm.expect(posts[0]).to.have.property("title");
  pm.expect(posts[0].title).to.be.a("string");
});
```

**Assertions Count:**
- Status code: 1
- Header: 1
- Response time: 1
- Array structure: 2
- Relationship validation: 3
- **Total: 8 assertions**

---

## 🔧 Pre-Request Script (Data Generation)

### POST Create Post - Pre-request Script

**Purpose:** Random data үүсгэх бүр request явуулахаас өмнө

```javascript
// Generate timestamp
const ts = Date.now();

// Save timestamp
pm.environment.set("requestTs", String(ts));

// Generate random title with timestamp (ensures uniqueness)
pm.environment.set("randomTitle", `lab14-title-${ts}`);

// Generate random body
pm.environment.set("randomBody", `lab14-body-${ts}`);

// Generate random userId (1-10)
pm.environment.set("randomUserId", String(Math.floor(Math.random() * 10) + 1));
```

**Body Request:**
```json
{
  "title": "{{randomTitle}}",
  "body": "{{randomBody}}",
  "userId": {{randomUserId}}
}
```

---

### POST Create Post - Test Script

```javascript
// ✓ Validate creation status (201 = Created)
pm.test("Status code is 201", function () {
  pm.response.to.have.status(201);
});

// ✓ Validate performance
pm.test("Response time is below 2000ms", function () {
  pm.expect(pm.response.responseTime).to.be.below(2000);
});

// ✓ Validate header
pm.test("Content-Type includes application/json", function () {
  pm.expect(pm.response.headers.get("Content-Type")).to.include("application/json");
});

// ✓ Get response
var createRes = pm.response.json();

// ✓ Validate response has required properties
pm.test("Create response has id/title/userId", function () {
  pm.expect(createRes).to.have.property("id");
  pm.expect(createRes).to.have.property("title");
  pm.expect(createRes).to.have.property("userId");
});

// ✓ Validate field types and business rules
pm.test("Field types and business rules are valid", function () {
  // Check id is numeric
  pm.expect(Number.isFinite(Number(createRes.id))).to.eql(true);
  
  // Check title matches what we sent
  pm.expect(createRes.title).to.eql(pm.environment.get("randomTitle"));
  
  // Check userId matches what we sent
  pm.expect(Number(createRes.userId)).to.eql(Number(pm.environment.get("randomUserId")));
});

// ⛓️ CHAINING: Save for next request
pm.environment.set("createdPostId", String(createRes.id));
```

**Assertions Count:**
- Status code: 1
- Response time: 1
- Header: 1
- Schema/properties: 1
- Data type & business logic: 3
- **Total: 7 assertions**

---

## 🔄 PUT Request (Full Update)

**Request:**
```
PUT {{baseUrl}}/posts/1

Body:
{
  "id": 1,
  "title": "{{randomTitle}}-updated",
  "body": "{{randomBody}}-updated",
  "userId": {{randomUserId}}
}
```

**Test Script:**
```javascript
// ✓ Status validation
pm.test("Status code is 200", function () {
  pm.response.to.have.status(200);
});

// ✓ Performance
pm.test("Response time is below 2000ms", function () {
  pm.expect(pm.response.responseTime).to.be.below(2000);
});

// ✓ Header
pm.test("Content-Type includes application/json", function () {
  pm.expect(pm.response.headers.get("Content-Type")).to.include("application/json");
});

// ✓ Get response
var putRes = pm.response.json();

// ✓ Validate updated values
pm.test("Updated payload includes expected values", function () {
  pm.expect(putRes.id).to.eql(1);
  
  // Check title was updated with suffix
  pm.expect(putRes.title).to.eql(pm.environment.get("randomTitle") + "-updated");
  
  // Check body contains "updated"
  pm.expect(putRes.body).to.include("updated");
  
  // Check userId matches
  pm.expect(Number(putRes.userId)).to.eql(Number(pm.environment.get("randomUserId")));
});
```

**Assertions Count:**
- Status code: 1
- Response time: 1
- Header: 1
- Update validation: 4
- **Total: 7 assertions**

---

## 🟠 PATCH Request (Partial Update)

**Request:**
```
PATCH {{baseUrl}}/posts/1

Body:
{
  "title": "{{randomTitle}}-patched"
}
```

**Test Script:**
```javascript
pm.test("Status code is 200", function () {
  pm.response.to.have.status(200);
});

pm.test("Response time is below 2000ms", function () {
  pm.expect(pm.response.responseTime).to.be.below(2000);
});

var patchRes = pm.response.json();

// ✓ Validate partial update (only title changed)
pm.test("Patched title is returned", function () {
  pm.expect(patchRes).to.have.property("title");
  pm.expect(patchRes.title).to.eql(pm.environment.get("randomTitle") + "-patched");
});

// ✓ Other fields should still exist
pm.test("Response has numeric id and JSON header", function () {
  pm.expect(Number.isFinite(Number(patchRes.id))).to.eql(true);
  pm.expect(pm.response.headers.get("Content-Type")).to.include("application/json");
});
```

**Assertions Count:**
- Status code: 1
- Response time: 1
- Partial update validation: 2
- Type/header validation: 2
- **Total: 6 assertions**

---

## ❌ DELETE Request

**Request:**
```
DELETE {{baseUrl}}/posts/1
```

**Test Script:**
```javascript
// ✓ Status validation
pm.test("Status code is 200", function () {
  pm.response.to.have.status(200);
});

// ✓ Performance
pm.test("Response time is below 2000ms", function () {
  pm.expect(pm.response.responseTime).to.be.below(2000);
});

// ✓ Header
pm.test("Content-Type includes application/json", function () {
  pm.expect(pm.response.headers.get("Content-Type")).to.include("application/json");
});

// ✓ Validate response body (JSONPlaceholder returns empty object)
pm.test("Body is an empty object", function () {
  var deleteRes = pm.response.json();
  pm.expect(deleteRes).to.be.an("object");
  pm.expect(Object.keys(deleteRes).length).to.eql(0);
});
```

**Assertions Count:**
- Status code: 1
- Response time: 1
- Header: 1
- Empty object validation: 2
- **Total: 5 assertions**

---

## 🚨 Negative Test (Error Handling)

### GET Missing User (404)

**Request:**
```
GET {{baseUrl}}/users/999999
```

**Test Script:**
```javascript
// ✓ Expect 404 status (NOT 500)
pm.test("Status code is 404", function () {
  pm.response.to.have.status(404);
});

// ✓ Performance even for error path
pm.test("Response time is below 2000ms", function () {
  pm.expect(pm.response.responseTime).to.be.below(2000);
});

// ✓ Header consistency
pm.test("Content-Type includes application/json", function () {
  pm.expect(pm.response.headers.get("Content-Type")).to.include("application/json");
});

// ✓ Error response format (contract validation)
pm.test("Negative path contract: body is empty or empty object", function () {
  const txt = pm.response.text().trim();
  pm.expect(txt === "" || txt === "{}").to.eql(true);
});
```

**Assertions Count:**
- Status code (404): 1
- Response time: 1
- Header: 1
- Error format: 1
- **Total: 4 assertions**

---

## 📊 Assertion Types Coverage

| Type | Count | Examples |
|------|-------|----------|
| Status Code | 8+ | 200, 201, 404 |
| Response Time | 8+ | `.to.be.below(2000)` |
| Headers | 6+ | Content-Type validation |
| JSON Schema/Properties | 8+ | `.to.have.property()` |
| Data Types | 5+ | `.to.be.a("string")`, `.to.be.a("number")` |
| Business Logic | 8+ | Email match `@`, userId chaining |
| **Total** | **43+** | **5 types minimum met** |

---

## 🎯 Key Patterns Used

### 1. **Variable Chaining**
```javascript
// Save from response
pm.environment.set("firstUserId", String(users[0].id));

// Use in next request
// URL: {{baseUrl}}/users/{{firstUserId}}

// Validate in test
pm.expect(user.id).to.eql(Number(pm.environment.get("firstUserId")));
```

### 2. **Pre-Request Data Generation**
```javascript
const ts = Date.now();
pm.environment.set("randomTitle", `lab14-title-${ts}`);
```

### 3. **Nested Object Validation**
```javascript
pm.expect(data).to.have.property("id");
pm.expect(data.id).to.be.a("number");
pm.expect(data.email).to.be.a("string").and.to.include("@");
```

### 4. **Array Relationship Validation**
```javascript
pm.expect(posts).to.be.an("array");
pm.expect(posts[0].userId).to.eql(Number(pm.environment.get("firstUserId")));
```

### 5. **Error Path Validation**
```javascript
pm.test("Negative case", function () {
  pm.response.to.have.status(404);  // Not 500!
});
```

---

## 📈 Test Metrics

- **Total Requests:** 8
- **Total Assertions:** 43+
- **Assertion Types:** 5
- **Request Types:** GET, POST, PUT, PATCH, DELETE
- **Error Cases:** 1 (404)
- **Chained Requests:** 3
- **Pre-Request Scripts:** 1
- **Newman Pass Rate (Expected):** 100% ✅

---

## 💡 Why This Structure?

✓ **Separation of concerns** - Each request has single responsibility
✓ **Reusable variables** - Chaining reduces duplicated data
✓ **Contract validation** - Both structure + values tested
✓ **Performance baseline** - Catch slowdowns early
✓ **Error paths** - Not just happy path
✓ **Newman ready** - Works in CI without modification
