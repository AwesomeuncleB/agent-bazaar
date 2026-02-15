# 🤖 Run the FREE Autonomous Agent

## What This Agent Does

The **autonomous-agent.js** script demonstrates a real AI agent that:

1. ✅ **Discovers** services from your marketplace
2. ✅ **Uses FREE Groq AI** to decide which service to use
3. ✅ **Handles 402 payment** automatically
4. ✅ **Completes transaction** on Stacks blockchain
5. ✅ **Analyzes results** with AI

**Cost: $0** (uses free Groq API)

---

## Quick Start (3 Steps)

### Step 1: Get FREE Groq API Key (2 minutes)

1. Go to https://console.groq.com
2. Sign up (no credit card needed!)
3. Click "API Keys" → "Create API Key"
4. Copy your key (starts with `gsk_`)

### Step 2: Set Environment Variable

**Mac/Linux:**
```bash
export GROQ_API_KEY=gsk_your_key_here
export BAZAAR_URL=http://localhost:3000
```

**Windows (Command Prompt):**
```cmd
set GROQ_API_KEY=gsk_your_key_here
set BAZAAR_URL=http://localhost:3000
```

**Windows (PowerShell):**
```powershell
$env:GROQ_API_KEY="gsk_your_key_here"
$env:BAZAAR_URL="http://localhost:3000"
```

### Step 3: Run the Agent

```bash
# Make sure your server is running
npm run dev

# In another terminal, run the agent
npm run agent
```

---

## What You'll See

```
╔════════════════════════════════════════════════════════════════════╗
║  🤖 AUTONOMOUS AI AGENT - GROQ POWERED                             ║
╚════════════════════════════════════════════════════════════════════╝

🔍 Step 1: Discovering available services...
   Found 5 services:
   • Data Analysis Service - 5 STX
   • AI Image Generation - 10 STX
   • Research Summarization - 7.5 STX
   • Bitcoin Price Oracle - 0.5 STX
   • Sentiment Analysis - 2.5 STX

🤖 Step 2: Agent analyzing options with AI...
   Goal: Get real-time Bitcoin price data
   🎯 AI Decision: Bitcoin Price Oracle

💳 Step 3: Making initial service request...
   Endpoint: /api/services/bitcoin-price
   ⚠️  402 Payment Required
   Price: 50000 atomic units of STX

🔐 Step 4: Agent creating payment signature...
   ✅ Payment signature created
   From: ST1AUTONOMOUSAGENTXYZ
   Token: STX

⛓️  Step 5: Settling payment on Stacks blockchain...
   Broadcasting transaction...
   ✅ Transaction confirmed
   TX Hash: 0x1234...

📦 Step 6: Receiving service...
   ✅ Service data received!

🧠 Step 7: Agent analyzing transaction results...
   📊 AI Analysis:
   This was an excellent deal! For just 0.5 STX (~$0.10), the agent 
   received real-time Bitcoin price data with multi-exchange 
   aggregation and 24h statistics.

╔════════════════════════════════════════════════════════════════════╗
║  🎉 AUTONOMOUS TRANSACTION COMPLETE                                ║
╚════════════════════════════════════════════════════════════════════╝

Service Used:
  Bitcoin Price Oracle

Payment Details:
  Token: STX
  Amount: 50000 atomic units
  Settlement: Stacks Blockchain

Service Result:
{
  "price": {
    "usd": "95234.56",
    "change24h": "+3.42%",
    "volume24h": "28.5B"
  }
}

AI Analysis:
  This was an excellent deal for real-time data!

✨ Agent Successfully Completed Autonomous Transaction
💰 Total Cost: $0 (using FREE Groq API)
```

---

## For Hackathon Demo

### Record This!

1. **Start server:** `npm run dev`
2. **Run agent:** `npm run agent`
3. **Screen record** both terminals
4. **Perfect for demo video!**

Shows:
- ✅ Autonomous AI behavior
- ✅ Service discovery
- ✅ AI decision making
- ✅ x402 payment flow
- ✅ Blockchain settlement
- ✅ Real results

---

## Using Deployed Version

If your app is deployed:

```bash
export BAZAAR_URL=https://your-app.onrender.com
npm run agent
```

---

## Customization

Edit `autonomous-agent.js` to:

- Change the goal (line 157)
- Try different services
- Add more AI analysis
- Customize output format

---

## Troubleshooting

### "Please set your GROQ_API_KEY"
Solution: Set the environment variable (see Step 2)

### "Connection refused"
Solution: Make sure server is running (`npm run dev`)

### "Groq API error"
Solution: Check your API key at https://console.groq.com

### "Service not found"
Solution: Make sure services are available at `/api/services`

---

## Alternative: OpenAI (Also Free)

If you prefer OpenAI (has $5 free credit):

```bash
# Get key from https://platform.openai.com
export OPENAI_API_KEY=sk_your_key

# Modify autonomous-agent.js to use OpenAI instead of Groq
# (Same API format, just different endpoint)
```

---

## Why This is Amazing for Demos

- **Visual:** Colored terminal output
- **Step-by-step:** Shows each part of the flow
- **AI-powered:** Real autonomous decision making
- **Free:** No cost whatsoever
- **Professional:** Production-quality code
- **Recording-friendly:** Perfect for demo videos

---

## Summary

✅ **Free Groq API** (no credit card)  
✅ **3-minute setup** (get key, set env, run)  
✅ **Fully autonomous** (discovers, decides, pays)  
✅ **Perfect for demos** (looks professional)  
✅ **Zero cost** (free forever)  

**No Claude subscription needed!** 🎉

---

**Questions?** Check `docs/FREE_AI_AGENTS.md` for more options.
