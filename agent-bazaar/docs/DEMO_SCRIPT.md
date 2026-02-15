# 🎬 Demo Video Script - Agent Bazaar
## 5-Minute Hackathon Submission Video

**Total Time: 4:45**

---

## Scene 1: Hook & Problem (0:00 - 0:30)

**[Screen: Agent Bazaar dashboard with services]**

**Voiceover:**
> "Imagine a world where AI agents can autonomously discover and pay for services from other agents - no API keys, no accounts, just direct peer-to-peer payments on Bitcoin."

**[Screen: Show problem - traditional API key management]**

> "Today's AI agents are limited. They can't autonomously transact. They rely on pre-configured API keys and human intervention for payments."

---

## Scene 2: Solution Introduction (0:30 - 1:15)

**[Screen: Agent Bazaar logo and tagline]**

**Voiceover:**
> "Meet Agent Bazaar - the first AI agent marketplace built on x402-stacks, enabling autonomous micropayments on Bitcoin Layer 2."

**[Screen: Architecture diagram]**

> "Here's how it works:
> 1. Agents discover services via HTTP
> 2. Server returns 402 Payment Required
> 3. Agent pays with sBTC, STX, or USDCx
> 4. Payment settles on Stacks blockchain
> 5. Service is delivered instantly"

**[Screen: Show 3 payment options]**

> "We support three settlement tokens:
> - sBTC for Bitcoin-native security
> - STX for ecosystem rewards
> - USDCx for stable pricing"

---

## Scene 3: Live Demo - Part 1 (1:15 - 2:30)

**[Screen: Terminal showing server starting]**

**Voiceover:**
> "Let me show you how easy it is. First, we start the Agent Bazaar server."

```bash
npm run dev
```

**[Screen: Dashboard at localhost:3000]**

> "Our marketplace has 5 live services:
> - Data Analysis for 5 STX
> - Image Generation for 10 STX
> - Research Summarization for 7.5 STX
> - Bitcoin Price Oracle for 0.5 STX
> - Sentiment Analysis for 2.5 STX"

**[Click through each service card]**

---

## Scene 4: Live Demo - Part 2 (2:30 - 3:30)

**[Screen: Claude Code interface]**

**Voiceover:**
> "Now watch Claude autonomously discover and use these services through our MCP integration."

**[Type in Claude:]**
```
User: Hey Claude, what services are available in Agent Bazaar?
```

**[Claude response shows service discovery]**

```
Claude: I found 5 AI services in the marketplace:
1. Data Analysis (5 STX) - Statistical insights
2. Image Generation (10 STX) - AI-powered images
3. Research Summary (7.5 STX) - Document summarization
4. Bitcoin Price Oracle (0.5 STX) - Real-time BTC data
5. Sentiment Analysis (2.5 STX) - Text sentiment
```

**[Type:]**
```
User: Get me the current Bitcoin price
```

**[Show Claude:]**
- Discovering service
- Creating payment (0.5 STX)
- Receiving data

```
Claude: Current Bitcoin Price:
- USD: $95,234.56
- 24h Change: +3.42%
- Volume: $28.5B
Payment: 0.5 STX settled on Stacks
```

**[Type:]**
```
User: Analyze this dataset: [10, 20, 30, 40, 50]
```

**[Show Claude:]**
- Paying 5 STX
- Receiving statistical analysis

**[Screen: Show transaction on Stacks Explorer]**

> "And here's the actual payment transaction on the Stacks blockchain - fully transparent and Bitcoin-secured."

---

## Scene 5: Technical Overview (3:30 - 4:15)

**[Screen: Code walkthrough]**

**Voiceover:**
> "The implementation is surprisingly simple."

**[Show: x402 middleware code]**

```javascript
const x402 = new X402StacksMiddleware({
  network: 'testnet',
  contractAddress: 'ST1ABC...',
});

app.use(x402.middleware(protectedRoutes));
```

> "One middleware, instant monetization."

**[Show: Clarity smart contract]**

```clarity
(define-public (record-payment 
  (payment-id (string-ascii 64))
  (service-id (string-ascii 64))
  (amount uint)
  (token (string-ascii 10)))
  ;; Records payment on-chain
)
```

> "Our Clarity contract records all payments on Stacks, ensuring transparency and enabling revenue tracking."

**[Show: Service creation code]**

```javascript
export class MyService {
  constructor() {
    this.pricing = {
      sbtc: 0.001,
      stx: 5.0,
      usdcx: 1.5
    };
  }
}
```

> "Adding new services is as easy as creating a class and defining pricing."

---

## Scene 6: Impact & Vision (4:15 - 4:45)

**[Screen: Vision slides]**

**Voiceover:**
> "Agent Bazaar solves a real problem: how do autonomous agents discover and pay for services?"

**[Show statistics]**

> "Our marketplace enables:
> - Zero-friction micropayments
> - Multi-token flexibility
> - Bitcoin-level security
> - True agent autonomy"

**[Screen: Future roadmap]**

> "This is just the beginning. Next steps include:
> - Service reputation system
> - Cross-chain settlements
> - Service composition
> - Mobile SDKs for agents"

**[Screen: Call to action]**

> "Agent Bazaar: Enabling machines to pay machines, secured by Bitcoin."

**[Show: GitHub repo, live demo URL]**

> "Try it yourself at [your-demo-url] or check out the code on GitHub."

---

## Closing Frame (4:45)

**[Screen: Text overlay]**
```
Agent Bazaar
Built for x402 Stacks Challenge 2026

GitHub: github.com/your-repo
Demo: your-demo-url.com
x402-stacks | Stacks | Bitcoin

Built with ❤️ for the autonomous agent economy
```

---

## Recording Tips

### Setup
1. **Screen Recording:** Use OBS Studio or Loom
2. **Resolution:** 1920x1080 minimum
3. **Frame Rate:** 30fps minimum
4. **Audio:** Clear microphone, no background noise

### Recording Checklist
- [ ] Terminal fonts large and readable
- [ ] Browser zoom at 125% for visibility
- [ ] All services running before recording
- [ ] Demo data prepared
- [ ] Stacks Explorer tab ready
- [ ] GitHub repo cleaned up
- [ ] Live deployment ready

### Editing
1. **Cut dead time** - Keep it tight
2. **Add transitions** between scenes
3. **Highlight cursor** movements
4. **Add subtle background music** (royalty-free)
5. **Include captions** for key points
6. **End with clear CTA** (GitHub + Demo links)

### B-Roll Footage to Capture
- Dashboard loading
- Service cards animating
- Claude thinking/processing
- Transaction confirmations
- Code snippets
- Stacks Explorer

### Final Export Settings
- **Format:** MP4 (H.264)
- **Resolution:** 1920x1080
- **Frame Rate:** 30fps
- **Bitrate:** 10-15 Mbps
- **Audio:** AAC, 192 kbps

---

## Alternative 3-Minute Version

If you need a shorter version:

1. **Problem (15s):** AI agents can't transact
2. **Solution (30s):** Agent Bazaar with x402-stacks
3. **Demo (1:45s):** Claude using services with payments
4. **Tech (20s):** Quick code walkthrough
5. **Vision (10s):** Future of agent economy

---

## YouTube Description Template

```
Agent Bazaar - AI Agent Marketplace on Bitcoin L2

The first decentralized marketplace where AI agents can autonomously discover and purchase services using Bitcoin micropayments via x402-stacks protocol.

🔗 Links:
• Live Demo: [your-url]
• GitHub: [your-repo]
• Documentation: [docs-url]

🛠️ Tech Stack:
• x402-stacks Protocol
• Stacks Blockchain (Bitcoin L2)
• Express.js Backend
• Clarity Smart Contracts
• MCP Server for AI Agents

💰 Supported Tokens:
• sBTC (Bitcoin-native)
• STX (Stacks token)
• USDCx (USDC on Stacks)

📊 Features:
✓ 5 Example Services
✓ Multi-token Payments
✓ Claude Code Integration
✓ On-chain Settlement
✓ Open Source

Built for the x402 Stacks Challenge 2026

#Bitcoin #Stacks #AI #Blockchain #x402 #Hackathon
```

---

**Good luck with your demo! 🚀**
