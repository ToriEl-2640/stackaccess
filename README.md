# stackaccess
Bitcoin-powered disability benefits platform.

# StacksAccess

Bitcoin-powered disability benefits and accessibility marketplace built on Stacks.

## 🎯 Overview

StacksAccess addresses critical barriers faced by 1.3 billion disabled individuals worldwide through:

1. **Verifiable Disability Credentials** - Privacy-preserving NFT credentials
2. **Assistive Tech Marketplace** - P2P trading with secure escrow
3. **Micro-Benefit Advances** - Instant Bitcoin-backed loans
4. **Emergency Access Fund** - Community-powered assistance
5. **Accessibility Bounties** - Task-based rewards

## 🚀 Quick Start

Requires Node.js 18+.

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Configuration
Copy `.env.example` to `.env` and adjust the network, contract address and contract names.

## 🧱 Tech Stack

React 18, TypeScript, Vite, Tailwind CSS, Stacks.js (`@stacks/connect`, `@stacks/transactions`), Clarity smart contracts (Clarinet project, see `Clarinet.toml`).

> Status: the UI in `src/App.tsx` is a front-end prototype with sample data. Wallet and contract calls are not yet wired up (see the commented example in `src/lib/stacks/contracts.ts`).

## 📝 Smart Contracts

- `disability-credential.clar` - NFT credential system
- `marketplace-escrow.clar` - Marketplace with escrow
- `emergency-fund.clar` - Community emergency fund
- `bounty.clar` - Accessibility task bounties

## 🔗 Links

- Demo, video and testnet contract links: to be added.

## 📄 License

MIT License - Built for Stacks Vibe Coding Hackathon 2025
