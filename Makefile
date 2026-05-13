.PHONY: help setup install test test-ci test-report test-all validate-env clean lint docs

help:
	@echo "Lab14 - API Testing with Postman + Newman"
	@echo "=========================================="
	@echo ""
	@echo "Available commands:"
	@echo ""
	@echo "  make setup            - Install Newman globally (first time setup)"
	@echo "  make install          - Install npm dependencies"
	@echo "  make test             - Run tests against dev environment"
	@echo "  make test-staging     - Run tests against staging environment"
	@echo "  make test-prod        - Run tests against prod environment (⚠️  be careful)"
	@echo "  make test-ci          - Run tests with CI environment (for GitHub Actions)"
	@echo "  make test-report      - Run tests with HTML report generation (dev env)"
	@echo "  make test-all         - Run all environments and generate reports"
	@echo "  make validate-env     - Validate all environment files"
	@echo "  make clean            - Remove generated reports"
	@echo ""
	@echo "Examples:"
	@echo "  make test                    # Quick local test run"
	@echo "  make test-report             # Test with detailed HTML report"
	@echo ""

setup:
	npm install -g newman newman-reporter-htmlextra
	@echo "✅ Newman installed globally"

install:
	npm install
	@echo "✅ Dependencies installed"

test:
	@echo "🧪 Running tests against dev environment..."
	newman run postman/collection.json \
		-e postman/env.dev.json \
		--reporters cli

test-staging:
	@echo "🧪 Running tests against staging environment..."
	newman run postman/collection.json \
		-e postman/env.staging.json \
		--reporters cli

test-prod:
	@echo "⚠️  Running tests against PRODUCTION..."
	@echo "Press Ctrl+C to cancel (5 second delay)"
	@sleep 5
	newman run postman/collection.json \
		-e postman/env.prod.json \
		--reporters cli

test-ci:
	@echo "🧪 Running tests with CI environment..."
	newman run postman/collection.json \
		-e postman/env.ci.json \
		--reporters cli,junit,htmlextra \
		--reporter-junit-export reports/api.xml \
		--reporter-htmlextra-export reports/api.html

test-report:
	@echo "🧪 Running tests with HTML report generation..."
	mkdir -p reports
	newman run postman/collection.json \
		-e postman/env.dev.json \
		--reporters cli,htmlextra \
		--reporter-htmlextra-export reports/api.html
	@echo ""
	@echo "✅ Report generated: reports/api.html"
	@echo "📊 Open it in your browser to see detailed results"

test-all: clean validate-env test-report
	@echo ""
	@echo "✅ All tests completed!"
	@echo "📊 View report at: reports/api.html"

validate-env:
	@echo "🔍 Validating environment files..."
	npm run validate:env

clean:
	rm -rf reports/*.html reports/*.xml
	@echo "🗑️  Reports cleaned"

lint:
	@echo "📝 Checking environment JSON files..."
	@for file in postman/env.*.json; do \
		echo "  Validating $$file..."; \
		node -e "JSON.parse(require('fs').readFileSync('$$file'))" && echo "    ✓ Valid JSON"; \
	done

docs:
	@echo "📚 Lab14 Documentation"
	@echo "======================"
	@echo ""
	@echo "Directory structure:"
	@echo "  postman/          - Postman collection and environments"
	@echo "  partA/            - Lab Part A: Setup documentation"
	@echo "  scripts/          - Helper scripts and utilities"
	@echo "  reports/          - Generated test reports"
	@echo "  .github/workflows - CI/CD pipeline configuration"
	@echo ""
	@echo "Key files:"
	@echo "  postman/collection.json    - 8+ API requests with assertions"
	@echo "  postman/env.*.json         - Environment configurations"
	@echo "  README.md                  - Quick start guide"
	@echo "  REFLECTION.md              - Lab reflection and analysis"
	@echo ""
	@echo "For more details, see: README.md"

.DEFAULT_GOAL := help
