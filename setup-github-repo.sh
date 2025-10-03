#!/bin/bash

# Chat Component POC - GitHub Repository Setup Script
# This script initializes the project as a GitHub public repository

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Repository configuration
REPO_NAME="chat-component-poc"
REPO_DESCRIPTION="Chat component POC with markdown rendering and syntax highlighting"

echo -e "${BLUE}🚀 Setting up GitHub repository for Chat Component POC${NC}"
echo "================================================="

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo -e "${RED}❌ Git is not installed. Please install Git first.${NC}"
    exit 1
fi

# Check if GitHub CLI is installed
if ! command -v gh &> /dev/null; then
    echo -e "${YELLOW}⚠️  GitHub CLI (gh) is not installed.${NC}"
    echo -e "${YELLOW}   You can install it with: brew install gh${NC}"
    echo -e "${YELLOW}   Or continue manually after the git setup.${NC}"
    USE_GH_CLI=false
else
    USE_GH_CLI=true
fi

# Get current directory name
CURRENT_DIR=$(basename "$PWD")
echo -e "${BLUE}📁 Current directory: ${CURRENT_DIR}${NC}"

# Check if already a git repository
if [ -d ".git" ]; then
    echo -e "${YELLOW}⚠️  This directory is already a git repository.${NC}"
    read -p "Do you want to continue and push to a new remote? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo -e "${RED}❌ Aborted.${NC}"
        exit 1
    fi
else
    # Initialize git repository
    echo -e "${BLUE}🔧 Initializing git repository...${NC}"
    git init
    
    # Set main as default branch
    git branch -M main
fi

# Create or update .gitignore
echo -e "${BLUE}📝 Creating .gitignore file...${NC}"
cat > .gitignore << 'EOF'
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

# Dependencies
node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Build outputs
build/
dist/

# Coverage directory used by tools like istanbul
coverage/
*.lcov

# Temporary folders
tmp/
temp/

# OS generated files
Thumbs.db
EOF

# Add all files
echo -e "${BLUE}📦 Adding files to git...${NC}"
git add .

# Check if there are any changes to commit
if git diff --cached --quiet; then
    echo -e "${YELLOW}⚠️  No changes to commit.${NC}"
else
    # Make initial commit
    echo -e "${BLUE}💾 Making initial commit...${NC}"
    git commit -m "Initial commit: Chat Component POC with React and Vite

Features:
- React-based chat component with markdown support
- Syntax highlighting for code blocks
- Responsive design with modern UI
- Multiple message types support
- Built with Vite for fast development"
fi

# GitHub repository creation
if [ "$USE_GH_CLI" = true ]; then
    echo -e "${BLUE}🌐 Creating GitHub repository...${NC}"
    
    # Check if user is logged in to GitHub CLI
    if ! gh auth status &> /dev/null; then
        echo -e "${YELLOW}🔐 Please login to GitHub first:${NC}"
        gh auth login
    fi
    
    # Create repository
    echo -e "${BLUE}🏗️  Creating public repository '${REPO_NAME}'...${NC}"
    gh repo create "$REPO_NAME" \
        --description "$REPO_DESCRIPTION" \
        --public \
        --source=. \
        --remote=origin \
        --push
    
    echo -e "${GREEN}✅ Repository created successfully!${NC}"
    echo -e "${GREEN}🔗 Repository URL: https://github.com/$(gh api user --jq .login)/${REPO_NAME}${NC}"
    
else
    # Manual GitHub setup instructions
    echo -e "${YELLOW}📋 Manual GitHub setup required:${NC}"
    echo -e "${YELLOW}1. Go to https://github.com/new${NC}"
    echo -e "${YELLOW}2. Repository name: ${REPO_NAME}${NC}"
    echo -e "${YELLOW}3. Description: ${REPO_DESCRIPTION}${NC}"
    echo -e "${YELLOW}4. Make it Public${NC}"
    echo -e "${YELLOW}5. Don't initialize with README (we already have one)${NC}"
    echo -e "${YELLOW}6. After creating, run these commands:${NC}"
    echo ""
    echo -e "${BLUE}git remote add origin https://github.com/YOUR_USERNAME/${REPO_NAME}.git${NC}"
    echo -e "${BLUE}git push -u origin main${NC}"
fi

# Display project information
echo ""
echo -e "${GREEN}🎉 Setup complete!${NC}"
echo "================================================="
echo -e "${BLUE}Project: ${NC}Chat Component POC"
echo -e "${BLUE}Type: ${NC}React + Vite application"
echo -e "${BLUE}Features: ${NC}Markdown rendering, syntax highlighting, responsive design"
echo ""
echo -e "${BLUE}📚 Next steps:${NC}"
echo -e "   • ${GREEN}npm install${NC} - Install dependencies"
echo -e "   • ${GREEN}npm run dev${NC} - Start development server"
echo -e "   • ${GREEN}npm run build${NC} - Build for production"
echo ""
echo -e "${BLUE}🛠️  Development commands:${NC}"
echo -e "   • ${GREEN}git status${NC} - Check repository status"
echo -e "   • ${GREEN}git add .${NC} - Stage changes"
echo -e "   • ${GREEN}git commit -m \"message\"${NC} - Commit changes"
echo -e "   • ${GREEN}git push${NC} - Push to GitHub"
echo ""
echo -e "${GREEN}Happy coding! 🚀${NC}"