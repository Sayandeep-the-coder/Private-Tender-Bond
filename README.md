# 🏗️ Private Tender Bond Registry

A privacy-preserving tender management system built on **Midnight Network**.

Construction companies can submit **shielded bid amounts**, ensuring fairness and preventing manipulation. Tender results are transparently announced after closure.

Built with ❤️ using Midnight Smart Contracts + React (Vite).

---

# 🌐 Live Concept

> Secure. Transparent. Private. Decentralized.

---

# 📌 Problem Statement

Traditional tender systems suffer from:

- ❌ Bid leakage
- ❌ Insider manipulation
- ❌ Lack of transparency
- ❌ No tamper-proof audit trail

---

# ✅ Solution

Private Tender Bond Registry ensures:

- 🔐 Private bid submissions (shielded)
- 🏛 Transparent tender closing
- 🏆 Public winner announcement
- 📜 Immutable blockchain records

Built using **Midnight's zero-knowledge smart contracts**.

---

# 🏛 System Architecture

```
Frontend (React + Chakra UI)
        ↓
Wallet (Lace / Midnight)
        ↓
Smart Contract (Compact)
        ↓
Midnight Blockchain
```

Optional Extension:

```
Frontend
   ↓
Backend (Node + Express)
   ↓
Blockchain
```

---

# 🧱 Project Structure

```
├── tender-cli/              # CLI tools & contract interaction
├── tender-contract/         # Smart contracts (Compact)
├── frontend-vite-react/     # React frontend
└── README.md
```

---

# 📜 Smart Contract (Midnight Compact)

Handles:

- Tender state (OPEN / CLOSED)
- Private bid storage
- Tender closing
- Winner selection

Core circuits:

- `submitBond()`
- `closeTender()`
- `selectWinner()`

Ensures:
- Bid privacy
- Tamper resistance
- Deterministic state transitions

---

# 🎨 Frontend – Private Tender Bond Registry

The frontend is built using:

- React (Vite + TypeScript)
- Chakra UI (Dark Theme – Green/Black)
- React Router
- Context API
- Midnight Web3 Integration
- Lace Wallet

---

## 📂 Frontend Structure

```
frontend-vite-react/
│
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── TenderCard.tsx
│   │   ├── BidForm.tsx
│   │   └── WalletButton.tsx
│   │
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── ActiveTenders.tsx
│   │   ├── TenderDetails.tsx
│   │   └── AdminPanel.tsx
│   │
│   ├── context/
│   │   ├── WalletContext.tsx
│   │   └── TenderContext.tsx
│   │
│   ├── App.tsx
│   └── main.tsx
```

---

# 🔐 Core Features

## 🏠 Home Page
- Privacy-focused hero section
- Feature highlights
- Navigation to active tenders

---

## 📋 Active Tenders
- Displays tender list
- Shows OPEN / CLOSED status
- Card-based layout

---

## 📝 Tender Details
- Complete project info
- If OPEN → Show bid submission
- If CLOSED → Show winner

---

## 📝 Bid Submission
- Enter bid amount
- Confirm submission
- Transaction feedback
- Private on-chain storage

---

## 🏛 Admin Panel
- Create tender
- Close tender
- Select winner
- Announce results

---

# 🔗 Wallet Integration

Users connect Lace wallet to:

- Submit private bids
- Sign transactions
- Interact with Midnight contract

UI Behavior:
- Show "Connect Wallet" if disconnected
- Show shortened wallet address if connected

---

# 🎨 UI Design

Theme:

- Black background
- Neon green accent
- Web3-style glow
- Rounded components
- Responsive design

Design communicates:

- Trust
- Security
- Decentralization

---

# ⚙️ Setup Instructions

## 📦 Prerequisites

- Node.js v23+
- npm v11+
- Docker
- Git LFS
- Compact tools
- Lace wallet extension
- Midnight faucet access

---

## 🔧 Install Dependencies

From project root:

```bash
npm install
npm run build
```

---

## 🌱 Environment Setup

Create `.env` files from templates:

- `tender-cli/.env_template`
- `frontend-vite-react/.env_template`

Add:

```
VITE_CONTRACT_ADDRESS=your_contract_address
VITE_NETWORK=preview
```

---

# 🚀 Run Frontend

```bash
npm run dev:frontend
```

Access:

```
http://localhost:5173
```

---

# 🔄 Smart Contract Flow

1. Admin initializes tender
2. Companies submit private bids
3. Admin closes tender
4. Winner selected
5. Winner publicly announced

All critical actions recorded on-chain.

---

# 🔒 Privacy Model

- Bid amounts stored as private ledger entries
- Not visible to other bidders
- Only revealed through contract logic

Powered by Midnight zero-knowledge framework.

---

# 📈 Future Improvements

- Automatic lowest-bid selection
- Escrow bond locking
- Role-based authentication
- Tender analytics dashboard
- IPFS document uploads
- Audit logs

---

# 🎯 Portfolio Value

This project demonstrates:

- Blockchain development
- Privacy-preserving smart contracts
- Full-stack Web3 architecture
- Wallet integration
- Secure UI state management

---

# ❤️ Built By

Sayandeep Saha  
B.Tech Engineering Student  
Full-Stack & Web3 Developer

---

# 📄 License

Apache-2.0
