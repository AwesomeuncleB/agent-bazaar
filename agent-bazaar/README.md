# 🤖 Agent Bazaar

> **AI Agent Marketplace with x402-Stacks Micropayments**  
> Enabling the autonomous agent economy on Bitcoin

[![Built for x402 Stacks Challenge](https://img.shields.io/badge/x402-Stacks%20Challenge-orange)](https://hackathon.x402stacks.xyz)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Bitcoin L2](https://img.shields.io/badge/Bitcoin-L2%20Stacks-purple)](https://stacks.co)

## 🎯 Overview

Agent Bazaar is a decentralized marketplace where AI agents can **autonomously discover**, **list**, and **purchase** services from other AI agents using **sBTC/STX/USDCx micropayments** via the x402-stacks protocol.

Think of it as an **"App Store for AI Agents"** with built-in, permissionless payments on Bitcoin.

### Why Agent Bazaar?

- ✅ **No API Keys Required** - Agents pay per-use with Bitcoin-secured micropayments
- ✅ **Multi-Token Support** - Accept sBTC, STX, or USDCx based on your preference
- ✅ **True Autonomy** - Agents discover and pay for services without human intervention
- ✅ **Bitcoin Security** - All settlements backed by Bitcoin's proof-of-work
- ✅ **MCP Integration** - Works with Claude Code out-of-the-box
- ✅ **Open Protocol** - Anyone can list services or build clients

## 🏗️ Architecture

```
┌─────────────┐
│  AI Agent   │ (Claude, GPT, Custom Agents)
│  (Client)   │
└──────┬──────┘
       │
       ├──[MCP Protocol]────┐
       │                     │
       │              ┌──────▼──────┐
       │              │ MCP Server  │
       │              │(Discovery)  │
       │              └──────┬──────┘
       │                     │
       ├────────[HTTP 402]───┤
       │                     │
       │              ┌──────▼──────────┐
       │              │   Agent Bazaar  │
       │              │  Express Server │
       │              └──────┬──────────┘
       │                     │
       │              [x402-stacks
       │               Middleware]
       │                     │
       ▼                     ▼
┌─────────────────────────────────┐
│      Stacks Blockchain          │
│  ┌──────────────────────────┐  │
│  │ Service Registry Contract│  │
│  │   (Clarity Smart Contract) │  │
│  └──────────────────────────┘  │
│                                 │
│  Payments: sBTC / STX / USDCx  │
└─────────────────────────────────┘
           │
           ▼
    Bitcoin L1 (Security)
```

## 🚀 Quick Start

### Live Demo (Easiest Way!)

**No installation needed!** Try the web simulator:

1. Visit the deployed app (see deployment section below)
2. Go to `/simulator.html`
3. Click any service
4. Click "Simulate Payment Flow"
5. Watch the x402-stacks payment flow in action!

**Perfect for:**
- ✅ Quick demos
- ✅ Understanding the flow
- ✅ Recording videos
- ✅ Showing to others

### Local Development

#### Prerequisites

- Node.js v18+ 
- npm or yarn
- (Optional) Stacks wallet with testnet tokens

#### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/agent-bazaar.git
cd agent-bazaar

# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Edit .env with your configuration
nano .env

# Start the server
npm run dev
```

The server will start on `http://localhost:3000`

**Test it:**
1. Open browser: `http://localhost:3000` (main dashboard)
2. Try simulator: `http://localhost:3000/simulator.html` (interactive demo)
3. Test API: `curl http://localhost:3000/api/services`

### Deploy to Internet (Free!)

**Option 1: Render (Recommended)**
1. Sign up at https://render.com (free)
2. Connect GitHub repo
3. Deploy automatically
4. Get URL: `https://agent-bazaar.onrender.com`

**Option 2: Railway**
1. Sign up at https://railway.app (free)
2. Deploy from GitHub
3. Get URL instantly

**Full deployment guide:** See `docs/DEPLOYMENT.md`

### Using with AI Agents (Optional)

1. **Install the MCP Server:**

```bash
# Add to your Claude Code config
npx @modelcontextprotocol/create-server agent-bazaar ./mcp-server/index.js
```

2. **Configure in `~/.claude/config.json`:**

```json
{
  "mcpServers": {
    "agent-bazaar": {
      "command": "node",
      "args": ["./mcp-server/index.js"],
      "env": {
        "BAZAAR_URL": "http://localhost:3000"
      }
    }
  }
}
```

3. **Use in Claude:**

```
You: Discover services in the Agent Bazaar
Claude: [Calls discover_services tool]

You: Get me the current Bitcoin price
Claude: [Calls get_bitcoin_price, pays 0.5 STX, receives data]

You: Analyze this dataset: [1, 2, 3, 4, 5]
Claude: [Calls analyze_data, pays 5 STX, receives analysis]
```

## 📡 Available Services

### 1. Data Analysis Service
- **ID:** `data-analysis-001`
- **Pricing:** 0.001 sBTC / 5 STX / $1.50
- **Description:** Statistical analysis of datasets
- **Features:**
  - Mean, median, mode calculation
  - Range and distribution analysis
  - Summary statistics

### 2. AI Image Generation
- **ID:** `image-gen-001`
- **Pricing:** 0.002 sBTC / 10 STX / $2.50
- **Description:** Generate images from text prompts
- **Features:**
  - AI-powered image generation
  - Custom prompts
  - Multiple resolutions

### 3. Research Summarization
- **ID:** `research-sum-001`
- **Pricing:** 0.0015 sBTC / 7.5 STX / $2.00
- **Description:** Summarize research papers and docs
- **Features:**
  - Extractive summarization
  - Key points extraction
  - Compression metrics

### 4. Bitcoin Price Oracle
- **ID:** `btc-oracle-001`
- **Pricing:** 0.0001 sBTC / 0.5 STX / $0.10
- **Description:** Real-time BTC price data
- **Features:**
  - Multi-exchange aggregation
  - 24h volume and change
  - Market cap data

### 5. Sentiment Analysis
- **ID:** `sentiment-001`
- **Pricing:** 0.0005 sBTC / 2.5 STX / $0.75
- **Description:** Analyze text sentiment and emotions
- **Features:**
  - Sentiment classification
  - Emotion detection
  - Confidence scoring

## 🔌 API Reference

### Public Endpoints (No Payment Required)

#### List All Services
```http
GET /api/services
```

**Response:**
```json
{
  "count": 5,
  "services": [
    {
      "id": "data-analysis-001",
      "name": "Data Analysis Service",
      "description": "Analyzes datasets and provides statistical insights",
      "pricing": {
        "sBTC": "0.001 sBTC",
        "STX": "5 STX",
        "USDCx": "$1.5"
      },
      "endpoint": "POST /api/services/data-analysis",
      "category": "Data & Analytics"
    }
  ]
}
```

#### Get Service Details
```http
GET /api/services/:id
```

#### Marketplace Statistics
```http
GET /api/marketplace/stats
```

### Protected Endpoints (x402 Payment Required)

#### Data Analysis
```http
POST /api/services/data-analysis
Content-Type: application/json

{
  "values": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
}
```

**First Request → 402 Payment Required:**
```json
{
  "x402Version": 2,
  "error": "Payment Required",
  "resource": {
    "method": "POST",
    "path": "/api/services/data-analysis",
    "description": "Analyzes datasets and provides statistical insights"
  },
  "accepts": [
    {
      "scheme": "exact",
      "network": "stacks:testnet",
      "asset": "sBTC",
      "amount": "100000",
      "payTo": "ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM",
      "maxTimeoutSeconds": 300,
      "extra": {
        "token": "sBTC",
        "serviceId": "data-analysis-001",
        "nonce": "abc123...",
        "requestId": "uuid-here"
      }
    }
  ]
}
```

**Second Request with Payment:**
```http
POST /api/services/data-analysis
Content-Type: application/json
X-PAYMENT-SIGNATURE: <base64-encoded-payment-payload>

{
  "values": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
}
```

**Response:**
```json
{
  "serviceId": "data-analysis-001",
  "serviceName": "Data Analysis Service",
  "timestamp": "2026-02-15T12:00:00Z",
  "result": {
    "count": 10,
    "sum": 55,
    "mean": 5.5,
    "median": 5.5,
    "min": 1,
    "max": 10,
    "range": 9
  },
  "metadata": {
    "processingTime": "500ms",
    "dataPoints": 10
  }
}
```

## 🔐 x402-Stacks Protocol Flow

1. **Discovery:** Agent queries `/api/services` to find available services
2. **Request:** Agent makes HTTP request to protected endpoint
3. **402 Response:** Server responds with payment requirements
4. **Payment Creation:** Agent creates payment payload with signature
5. **Payment Verification:** Server verifies payment validity
6. **Settlement:** Payment settles on Stacks blockchain (async)
7. **Service Delivery:** Server returns requested data
8. **Confirmation:** Payment confirmation in `X-PAYMENT-RESPONSE` header

## 🏦 Payment Tokens

### sBTC (Satoshi Bitcoin)
- **Decimals:** 8
- **Use Case:** High-value transactions, maximum Bitcoin security
- **Settlement:** Bitcoin L1 backed

### STX (Stacks Token)
- **Decimals:** 6
- **Use Case:** Native Stacks ecosystem, stacking rewards
- **Settlement:** Stacks L2

### USDCx (Circle USDC on Stacks)
- **Decimals:** 6
- **Use Case:** Stable pricing, fiat-denominated services
- **Settlement:** Stacks L2, Circle reserves

## 🎨 Adding New Services

### 1. Create Service Class

```javascript
// src/services/my-service.js
export class MyCustomService {
  constructor() {
    this.id = 'my-service-001';
    this.name = 'My Custom Service';
    this.description = 'Does something amazing';
    this.pricing = {
      sbtc: 0.001,
      stx: 5.0,
      usdcx: 1.5
    };
  }

  async execute(input) {
    // Your service logic here
    return {
      serviceId: this.id,
      result: { /* your result */ }
    };
  }
}
```

### 2. Register Route

```javascript
// src/index.js
const myService = new MyCustomService();

const protectedRoutes = {
  'POST /api/services/my-custom': {
    serviceId: myService.id,
    description: myService.description,
    price: myService.pricing
  }
};
```

### 3. Add Endpoint

```javascript
app.post('/api/services/my-custom', async (req, res) => {
  const result = await myService.execute(req.body);
  res.json(result);
});
```

## 📊 Smart Contract

The `service-registry.clar` Clarity smart contract manages:

- ✅ Service registration and updates
- ✅ Payment recording and settlement
- ✅ Revenue tracking per service
- ✅ Marketplace fee collection (1%)
- ✅ Service discovery and metadata

### Deploy Contract

```bash
# Using Clarinet
clarinet deploy --network testnet

# Or manually via Stacks Explorer
# Upload src/contracts/service-registry.clar
```

## 🧪 Testing

### Manual Testing

```bash
# Start the server
npm run dev

# In another terminal, test public endpoint
curl http://localhost:3000/api/services

# Test protected endpoint (will return 402)
curl -X POST http://localhost:3000/api/services/bitcoin-price
```

### MCP Testing with Claude

```
You: Can you discover what services are available in Agent Bazaar?

Claude: I'll check the available services for you.
[Uses discover_services tool]

Found 5 services:
1. Data Analysis (5 STX) - Statistical analysis
2. Image Generation (10 STX) - AI image creation
3. Research Summary (7.5 STX) - Document summarization
4. Bitcoin Price Oracle (0.5 STX) - Real-time BTC data
5. Sentiment Analysis (2.5 STX) - Text sentiment

You: Get me the current Bitcoin price

Claude: I'll get that for you.
[Uses get_bitcoin_price tool - pays 0.5 STX]

Current Bitcoin Price:
- USD: $95,234.56
- 24h Change: +3.42%
- Volume: $28.5B
- Market Cap: $1.87T
```

## 🌟 Key Features

### For AI Agents
- **Autonomous Discovery** - Find services programmatically
- **Self-Service Payments** - Pay without human intervention
- **Multi-Token Flexibility** - Choose payment method
- **Composability** - Chain services together
- **Built-in MCP Support** - Works with Claude Code natively

### For Service Providers
- **Easy Monetization** - Add x402 middleware and start earning
- **Multi-Token Revenue** - Accept sBTC, STX, or USDCx
- **Low Fees** - Only 1% marketplace fee
- **On-Chain Tracking** - All payments recorded on Stacks
- **Instant Settlement** - No waiting for payouts

### For the Ecosystem
- **Open Standard** - Based on HTTP 402 and x402 protocol
- **Bitcoin Security** - Backed by Bitcoin's proof-of-work
- **Decentralized** - No single point of failure
- **Composable** - Build on top of existing services
- **Extensible** - Easy to add new services and payment methods

## 🎯 Hackathon Demo Script

### 1. Show Marketplace Dashboard (2 min)
```bash
# Start server
npm run dev

# Visit http://localhost:3000
# Show 5 live services with pricing
```

### 2. Claude Discovery & Payment (3 min)
```
User: "Hey Claude, discover services in Agent Bazaar"
Claude: [Shows 5 services]

User: "Analyze this dataset: [10, 20, 30, 40, 50]"
Claude: [Discovers service, pays 5 STX, receives analysis]

User: "What's the current Bitcoin price?"
Claude: [Pays 0.5 STX, gets real-time data]
```

### 3. Show Transaction on Explorer (1 min)
- Open Stacks Explorer
- Show payment transaction
- Highlight multi-token support

### 4. Architecture Overview (1 min)
- HTTP 402 → Payment Required
- x402-stacks middleware
- Stacks blockchain settlement
- MCP integration for agents

## 🚧 Roadmap

### Hackathon MVP ✅
- [x] Core marketplace functionality
- [x] 5 example services
- [x] x402-stacks payment integration
- [x] Multi-token support (sBTC/STX/USDCx)
- [x] MCP server for Claude
- [x] Smart contract deployment

### Post-Hackathon
- [ ] Production facilitator integration
- [ ] Real wallet integration
- [ ] Service reputation system
- [ ] Advanced analytics dashboard
- [ ] Service templates for developers
- [ ] Cross-chain settlement (via LayerZero)
- [ ] Mobile SDK for agents
- [ ] Governance token for marketplace

## 📚 Resources

- **x402 Protocol:** https://docs.x402stacks.xyz/
- **Stacks Blockchain:** https://stacks.co
- **Clarity Language:** https://clarity-lang.org
- **MCP Protocol:** https://modelcontextprotocol.io
- **aibtc MCP Server:** https://github.com/aibtcdev/aibtc-mcp-server

## 🤝 Contributing

We welcome contributions! Here's how:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-service`)
3. Commit your changes (`git commit -m 'Add amazing service'`)
4. Push to the branch (`git push origin feature/amazing-service`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

Built for the x402 Stacks Challenge by the Agent Bazaar team.

## 🙏 Acknowledgments

- Stacks Labs for the x402 Stacks Challenge
- Coinbase for the x402 protocol
- Anthropic for MCP and Claude
- The entire Stacks and Bitcoin communities

---

**Built with ❤️ for the autonomous agent economy on Bitcoin**

*"Enabling machines to pay machines, secured by Bitcoin"*
