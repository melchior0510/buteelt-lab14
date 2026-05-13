/**
 * Postman Test Patterns - Common reusable test templates
 * Reference these patterns when writing test scripts in Postman
 * 
 * How to use: Copy-paste the relevant pattern into your request's "Tests" tab
 */

// ============================================================================
// PATTERN 1: Status Code Validation
// ============================================================================
pm.test("Status code is 200", function () {
  pm.response.to.have.status(200);
});

// For different status codes:
pm.test("Status code is 201 (Created)", function () {
  pm.response.to.have.status(201);
});

pm.test("Status code is 204 (No Content)", function () {
  pm.response.to.have.status(204);
});

pm.test("Status code is 4xx or 5xx", function () {
  pm.expect(pm.response.code).to.be.oneOf([400, 401, 403, 404, 500, 502, 503]);
});

// ============================================================================
// PATTERN 2: Response Time (Performance)
// ============================================================================
pm.test("Response time is below 1000ms", function () {
  pm.expect(pm.response.responseTime).to.be.below(1000);
});

pm.test("Response time is below 2000ms", function () {
  pm.expect(pm.response.responseTime).to.be.below(2000);
});

// ============================================================================
// PATTERN 3: Header Validation
// ============================================================================
pm.test("Content-Type is application/json", function () {
  pm.expect(pm.response.headers.get("Content-Type")).to.include("application/json");
});

pm.test("Response has required headers", function () {
  pm.expect(pm.response.headers.has("Content-Type")).to.eql(true);
  pm.expect(pm.response.headers.has("Server")).to.eql(true);
});

// ============================================================================
// PATTERN 4: JSON Schema & Property Validation
// ============================================================================
pm.test("Response has required properties", function () {
  const data = pm.response.json();
  pm.expect(data).to.have.property("id");
  pm.expect(data).to.have.property("email");
  pm.expect(data).to.have.property("name");
});

pm.test("Response array contains objects with required properties", function () {
  const users = pm.response.json();
  pm.expect(users).to.be.an("array");
  users.forEach((user) => {
    pm.expect(user).to.have.property("id");
    pm.expect(user).to.have.property("email");
  });
});

// ============================================================================
// PATTERN 5: Data Type Validation
// ============================================================================
pm.test("Field types are correct", function () {
  const data = pm.response.json();
  pm.expect(data.id).to.be.a("number");
  pm.expect(data.email).to.be.a("string");
  pm.expect(data.active).to.be.a("boolean");
  pm.expect(data.tags).to.be.an("array");
});

// ============================================================================
// PATTERN 6: Business Logic / Value Validation
// ============================================================================
pm.test("Email field matches email format", function () {
  const data = pm.response.json();
  pm.expect(data.email).to.match(/@/);
  // More strict email regex:
  pm.expect(data.email).to.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
});

pm.test("User ID matches expected value", function () {
  const data = pm.response.json();
  const expectedId = Number(pm.environment.get("firstUserId"));
  pm.expect(data.id).to.eql(expectedId);
});

pm.test("Array length is greater than 0", function () {
  const data = pm.response.json();
  pm.expect(data).to.be.an("array");
  pm.expect(data.length).to.be.above(0);
});

// ============================================================================
// PATTERN 7: Negative Tests (Error Handling)
// ============================================================================
pm.test("Negative test: Invalid ID returns 404", function () {
  pm.response.to.have.status(404);
});

pm.test("Negative test: Bad request returns 400", function () {
  pm.response.to.have.status(400);
  const error = pm.response.json();
  pm.expect(error).to.have.property("error");
  pm.expect(error.error).to.include("Invalid");
});

// ============================================================================
// PATTERN 8: Response Chaining (Save for next request)
// ============================================================================
// After a POST/GET request, save values for use in the next request:
pm.test("Capture response data for chaining", function () {
  const data = pm.response.json();
  
  // Save the ID for use in next request
  pm.environment.set("userId", String(data.id));
  pm.environment.set("userEmail", data.email);
  
  // Save array responses
  pm.environment.set("firstItemId", String(data[0].id));
});

// ============================================================================
// PATTERN 9: Pre-Request Script (Setup / Generate Data)
// ============================================================================
// Use this in the "Pre-request Script" tab BEFORE the request runs

// Generate random data:
const timestamp = Date.now();
pm.environment.set("randomTitle", `post-${timestamp}`);
pm.environment.set("randomBody", `Body created at ${new Date().toISOString()}`);
pm.environment.set("randomUserId", String(Math.floor(Math.random() * 10) + 1));

// Generate random email:
const randomId = Math.floor(Math.random() * 10000);
pm.environment.set("randomEmail", `test${randomId}@example.com`);

// ============================================================================
// PATTERN 10: Conditional Logic in Tests
// ============================================================================
pm.test("Conditional validation", function () {
  const data = pm.response.json();
  
  // If status is 201, expect certain properties
  if (pm.response.code === 201) {
    pm.expect(data).to.have.property("id");
  }
  
  // If array is not empty, validate first item
  if (Array.isArray(data) && data.length > 0) {
    pm.expect(data[0]).to.have.property("id");
  }
});

// ============================================================================
// PATTERN 11: Logging for Debugging
// ============================================================================
pm.test("Logging request/response data", function () {
  console.log("Request URL:", pm.request.url);
  console.log("Status Code:", pm.response.code);
  console.log("Response Body:", pm.response.json());
  console.log("Environment variables:", pm.environment.toObject());
});

// ============================================================================
// PATTERN 12: Multiple Assertions in One Test
// ============================================================================
pm.test("Comprehensive validation", function () {
  pm.response.to.have.status(200);
  
  const data = pm.response.json();
  pm.expect(data).to.have.property("id").that.is.a("number");
  pm.expect(data).to.have.property("email").that.is.a("string").and.includes("@");
  pm.expect(data).to.have.property("name").that.is.a("string").and.is.not.empty;
  
  pm.expect(pm.response.responseTime).to.be.below(1000);
  pm.expect(pm.response.headers.get("Content-Type")).to.include("application/json");
});

// ============================================================================
// PATTERN 13: Array & Object Deep Validation
// ============================================================================
pm.test("Validate complex nested objects", function () {
  const data = pm.response.json();
  
  // Validate object nested properties
  pm.expect(data).to.have.nested.property("address.city");
  pm.expect(data.address.city).to.be.a("string");
  
  // Validate array of objects
  if (Array.isArray(data) && data.length > 0) {
    pm.expect(data[0]).to.include.all.keys("id", "email", "name");
  }
});

// ============================================================================
// Tips for Writing Tests
// ============================================================================
/*
1. One assertion per test - easier to read reports
2. Use descriptive test names - "Status is 200" vs just "Status"
3. Validate contract (schema) + values (business logic)
4. Always test error paths (negative tests)
5. Use pre-request scripts for setup/data generation
6. Save IDs from responses for chaining requests
7. Use environment variables for URLs, IDs, tokens
8. Set reasonable timeouts for performance tests
9. Validate headers and content types
10. Log data when debugging in Newman reports
*/
