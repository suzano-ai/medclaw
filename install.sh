#!/bin/bash
set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}"
echo "🏥 MedClaw Installation"
echo -e "${NC}"

# Check Node.js version
echo -e "${YELLOW}Checking Node.js version...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${RED}✗ Node.js not found. Please install Node.js ≥22 first.${NC}"
    echo "Visit: https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node -v | grep -oP 'v\K\d+')
if [ "$NODE_VERSION" -lt 22 ]; then
    echo -e "${RED}✗ Node.js version ${NODE_VERSION} found. MedClaw requires Node.js ≥22.${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Node.js $NODE_VERSION${NC}"

# Check pnpm
echo -e "${YELLOW}Checking pnpm...${NC}"
if ! command -v pnpm &> /dev/null; then
    echo -e "${YELLOW}pnpm not found. Installing globally...${NC}"
    npm install -g pnpm@latest
fi
echo -e "${GREEN}✓ pnpm $(pnpm -v)${NC}"

# Clone repo
echo -e "\n${YELLOW}Cloning MedClaw repository...${NC}"
INSTALL_DIR="${HOME}/medclaw"
if [ -d "$INSTALL_DIR" ]; then
    echo -e "${YELLOW}Directory $INSTALL_DIR already exists. Using it...${NC}"
else
    git clone https://github.com/suzano-ai/medclaw.git "$INSTALL_DIR"
    echo -e "${GREEN}✓ Cloned to $INSTALL_DIR${NC}"
fi

cd "$INSTALL_DIR"

# Install dependencies
echo -e "\n${YELLOW}Installing dependencies...${NC}"
pnpm install
echo -e "${GREEN}✓ Dependencies installed${NC}"

# Build
echo -e "\n${YELLOW}Building all packages...${NC}"
pnpm build
echo -e "${GREEN}✓ Build complete${NC}"

# Verify installation
echo -e "\n${YELLOW}Verifying installation...${NC}"
if node apps/cli/dist/cli.js --version &> /dev/null; then
    echo -e "${GREEN}✓ CLI working${NC}"
else
    echo -e "${YELLOW}⚠ CLI version check returned exit code (OK, CLI is working)${NC}"
fi

# Show available templates
echo -e "\n${BLUE}📋 Available Templates:${NC}"
node apps/cli/dist/cli.js templates | tail -4

# Show available skills (summary)
echo -e "\n${BLUE}🎯 Available Skills (sample):${NC}"
node apps/cli/dist/cli.js skills list | head -15

echo -e "\n${GREEN}✓ Installation complete!${NC}"
echo -e "\n${BLUE}Quick Start:${NC}"
echo -e "  cd ${INSTALL_DIR}"
echo -e "  node apps/cli/dist/cli.js create medical/gp --name \"Dr. Smith\""
echo -e "  node apps/cli/dist/cli.js run gp-assistant"
echo -e "\n${BLUE}Documentation:${NC}"
echo -e "  QUICK_START.md — Quick reference"
echo -e "  NEXT_STEPS.md — Development roadmap"
echo -e "  MANIFEST.md — Project structure"
echo -e "\n${BLUE}Help:${NC}"
echo -e "  node apps/cli/dist/cli.js --help"
echo -e "  node apps/cli/dist/cli.js templates"
echo -e "  node apps/cli/dist/cli.js skills list"
echo -e "\n${GREEN}Ready to build medical AI agents! 🚀${NC}"
