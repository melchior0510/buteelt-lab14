# Contributing to Lab14 API Testing

Guidelines for extending and improving this project.

## Code Style

Follow these conventions:

- **JSON**: 2 spaces indentation, sorted keys
- **JavaScript**: 2 spaces indentation, single quotes
- **YAML**: 2 spaces indentation, consistent with GitHub Actions syntax
- **Markdown**: Line breaks at ~80 characters

See `.editorconfig` for IDE configuration.

## Adding New Test Requests

1. **In Postman Desktop**:
   - Open collection
   - Right-click folder → "Add Request"
   - Set method, URL, headers
   - Add test script with assertions

2. **Export to JSON**:
   - Menu → Export → v2.1 format
   - Replace `postman/collection.json`
   - Commit changes

3. **Test Requirements**:
   - Use `{{baseUrl}}` variable (no hardcoding URLs)
   - Add 2-3 assertions per request (minimum)
   - Include description in request
   - Group in appropriate folder

## Adding Environment Variables

1. In Postman Desktop → Environments
2. Add key-value pairs
3. Export: `postman/env.{name}.json`
4. For secrets: use `PLACEHOLDER_IF_NEEDED` as value
5. Document in README.md

## Writing Test Scripts

Follow patterns from `scripts/postman-test-patterns.js`:

```javascript
pm.test("Status code is 200", function () {
  pm.response.to.have.status(200);
});

pm.test("Response has required fields", function () {
  const data = pm.response.json();
  pm.expect(data).to.have.property("id");
});
```

## Modifying CI/CD Workflow

Edit `.github/workflows/api-tests.yml`:

1. Change test triggers (on: push, pull_request)
2. Adjust Node version, reporters
3. Add environment secrets
4. Modify artifact retention

After changes:
```bash
# Test workflow syntax
npm run validate:env
```

## Extending Scripts

Add new utility scripts in `scripts/`:

1. Create `.js` file
2. Add npm script in `package.json`
3. Use for automation tasks
4. Document in `scripts/README.md`

## Documentation Updates

- README.md: User-facing setup and usage
- REFLECTION.md: Lab analysis and insights
- scripts/README.md: Script documentation
- This file: Contribution guidelines

## Commit Guidelines

Keep history clean:

```bash
# Good commit messages
git commit -m "Add negative test for invalid user ID"
git commit -m "Improve workflow caching strategy"
git commit -m "Refactor test assertions for clarity"

# Avoid
git commit -m "fix"
git commit -m "updates"
```

## Testing Changes Locally

Before pushing:

```bash
# Validate environments
npm run validate:env

# Run tests
npm run test

# Generate report
npm run test:report

# Open and review reports/api.html
```

## Adding Dependencies

Only add essential packages:

```bash
npm install <package-name>
npm install --save-dev <package-name>
```

Update package.json and commit.

## Branch Strategy

```
main (production-ready)
  ↑
develop (integration branch)
  ↑
feature/xxx (your work)
```

## Pull Request Template

```markdown
## Changes
- Brief description

## Checklist
- [ ] Tests pass locally
- [ ] Documentation updated
- [ ] Commit messages are clear
- [ ] No secrets committed
```

## Common Tasks

### To add a new environment
1. Create `postman/env.newenv.json`
2. Add npm script: `"test:newenv": "newman run postman/collection.json -e postman/env.newenv.json"`
3. Add Makefile target
4. Document in README.md

### To add a new request
1. Add to collection in Postman
2. Export and commit
3. Update README.md request count
4. Add assertions (≥2 per request)

### To improve assertions
1. Open `postman/collection.json` in editor
2. Find request's "event" section
3. Enhance test scripts
4. Export from Postman and commit

## Questions?

Refer to:
- README.md (usage)
- scripts/postman-test-patterns.js (test patterns)
- REFLECTION.md (design decisions)
- Postman documentation (features)
