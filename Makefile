.PHONY: dev build deploy clean

# Development
dev:
	npm run dev

# Build for production
build:
	npm run build

# Deploy to AWS
deploy:
	./deploy/deploy.sh

# Clean build artifacts
clean:
	rm -rf .next out node_modules/.cache

# Install dependencies
install:
	npm install

# Lint
lint:
	npm run lint

# Type check
typecheck:
	npx tsc --noEmit

# Full check before deploy
check: lint typecheck build
	@echo "All checks passed!"

# Help
help:
	@echo "Available commands:"
	@echo "  make dev        - Start development server"
	@echo "  make build      - Build for production"
	@echo "  make deploy     - Deploy to AWS"
	@echo "  make clean      - Clean build artifacts"
	@echo "  make install    - Install dependencies"
	@echo "  make lint       - Run linter"
	@echo "  make typecheck  - Run TypeScript check"
	@echo "  make check      - Run all checks before deploy"
