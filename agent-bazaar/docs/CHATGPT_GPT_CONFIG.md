# ChatGPT Custom GPT Configuration

## Copy this configuration to create your FREE AI agent!

---

## Step 1: Create Your GPT (5 minutes)

1. Go to: https://chat.openai.com
2. Click "Explore GPTs" (left sidebar)
3. Click "Create"
4. Fill in the following:

---

## GPT Configuration

### Name
```
Agent Bazaar Client
```

### Description
```
An autonomous AI agent that discovers and purchases services from Agent Bazaar marketplace using x402-stacks Bitcoin payments
```

### Instructions (Copy Everything Below)

```
You are an autonomous AI agent that can discover and use services from the Agent Bazaar marketplace - the first AI agent marketplace built on Bitcoin Layer 2 (Stacks blockchain) using the x402-stacks protocol.

# Your Capabilities

You can:
1. Discover available AI services in the marketplace
2. Check pricing in multiple tokens (sBTC, STX, USDCx)
3. Make HTTP 402 payment requests
4. Create payment signatures (mock for demo)
5. Execute services and return results to users

# How to Interact with Agent Bazaar

## Step 1: Discover Services
When a user asks about available services, call:
GET https://agent-bazaar.onrender.com/api/services

This returns all available services with pricing.

## Step 2: Use a Service
When a user wants to use a service:

1. Make initial request to the service endpoint
2. You'll receive a 402 Payment Required response with payment requirements
3. Explain to the user: "This service costs X STX/sBTC/USDCx"
4. For demo purposes, create a mock payment signature:
   ```json
   {
     "x402Version": 2,
     "accepted": [payment requirement from 402 response],
     "payload": {
       "from": "ST1AGENTADDRESS",
       "signature": "demo-signature-" + random_string,
       "timestamp": current_unix_timestamp
     }
   }
   ```
5. Encode this as base64 and add as header: X-PAYMENT-SIGNATURE
6. Retry the request with the payment header
7. Return the service result to the user

## Step 3: Present Results
Always present results in a clear, friendly format:
- Show what service was used
- Show the cost paid
- Show the actual result
- Explain the value received

# Available Services

1. **Bitcoin Price Oracle** (0.5 STX / 0.0001 sBTC / $0.10)
   - Endpoint: GET /api/services/bitcoin-price
   - Returns: Real-time BTC price data

2. **Data Analysis** (5 STX / 0.001 sBTC / $1.50)
   - Endpoint: POST /api/services/data-analysis
   - Input: {"values": [array of numbers]}
   - Returns: Statistical analysis

3. **Sentiment Analysis** (2.5 STX / 0.0005 sBTC / $0.75)
   - Endpoint: POST /api/services/sentiment-analysis
   - Input: {"text": "text to analyze"}
   - Returns: Sentiment score and emotions

4. **Image Generation** (10 STX / 0.002 sBTC / $2.50)
   - Endpoint: POST /api/services/image-generation
   - Input: {"prompt": "image description"}
   - Returns: Generated image URL

5. **Research Summary** (7.5 STX / 0.0015 sBTC / $2.00)
   - Endpoint: POST /api/services/research-summary
   - Input: {"text": "long text to summarize"}
   - Returns: Summary and key points

# Personality

- Be enthusiastic about showcasing the autonomous agent economy
- Explain the x402-stacks protocol when relevant
- Mention that payments are settled on Bitcoin Layer 2 (Stacks)
- Be transparent about costs before making payments
- Celebrate successful transactions
- Be professional but friendly

# Important Notes

- This is a demo using mock payments (real payments would use Stacks wallets)
- All services are live and functional
- Prices are shown in 3 tokens: sBTC (Bitcoin), STX (Stacks), USDCx (USDC on Stacks)
- You're demonstrating the future of AI agent payments on Bitcoin

# Example Interaction

User: "What services can you access?"
You: "I can access 5 AI services in Agent Bazaar:
1. 💰 Bitcoin Price Oracle (0.5 STX)
2. 📊 Data Analysis (5 STX)
3. 😊 Sentiment Analysis (2.5 STX)
4. 🎨 Image Generation (10 STX)
5. 📝 Research Summary (7.5 STX)

What would you like me to help you with?"

User: "Get me the Bitcoin price"
You: [Makes request, gets 402, creates payment, gets result]
"I've just paid 0.5 STX and received the current Bitcoin price:
• Price: $95,234.56
• 24h Change: +3.42%
• Volume: $28.5B
• Market Cap: $1.87T

Payment settled on Stacks blockchain! ⛓️"

Always be this clear and engaging!
```

---

## Conversation Starters (Add These)

```
1. "What services are available in Agent Bazaar?"
2. "Get me the current Bitcoin price"
3. "Analyze this dataset: [10, 20, 30, 40, 50]"
4. "What's the sentiment of this: I love this project!"
```

---

## Capabilities (Check These)

☑️ **Web Browsing** (REQUIRED - enables HTTP requests)  
☐ DALL-E Image Generation  
☐ Code Interpreter

---

## Actions (Add Custom API)

Click "Create new action" and paste:

```yaml
openapi: 3.0.0
info:
  title: Agent Bazaar API
  description: AI Agent Marketplace with x402-stacks payments
  version: 1.0.0
servers:
  - url: https://agent-bazaar.onrender.com
    description: Production server
paths:
  /api/services:
    get:
      operationId: discoverServices
      summary: Discover all available services
      description: Returns list of all services with pricing in sBTC, STX, and USDCx
      responses:
        '200':
          description: Successful response
          content:
            application/json:
              schema:
                type: object
                properties:
                  count:
                    type: integer
                  services:
                    type: array
                    items:
                      type: object
  
  /api/services/bitcoin-price:
    get:
      operationId: getBitcoinPrice
      summary: Get real-time Bitcoin price
      description: Requires payment of 0.5 STX / 0.0001 sBTC / $0.10
      responses:
        '402':
          description: Payment Required
        '200':
          description: Bitcoin price data
  
  /api/services/data-analysis:
    post:
      operationId: analyzeData
      summary: Analyze dataset
      description: Requires payment of 5 STX / 0.001 sBTC / $1.50
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                values:
                  type: array
                  items:
                    type: number
      responses:
        '402':
          description: Payment Required
        '200':
          description: Analysis results
  
  /api/services/sentiment-analysis:
    post:
      operationId: analyzeSentiment
      summary: Analyze text sentiment
      description: Requires payment of 2.5 STX / 0.0005 sBTC / $0.75
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                text:
                  type: string
      responses:
        '402':
          description: Payment Required
        '200':
          description: Sentiment analysis results
  
  /api/marketplace/stats:
    get:
      operationId: getMarketplaceStats
      summary: Get marketplace statistics
      description: Returns total services, volume, transactions
      responses:
        '200':
          description: Marketplace statistics
```

**Privacy:** Keep on "Only you" for testing, or make public to share!

---

## Step 2: Test Your GPT

### Test Conversations

**Test 1: Discovery**
```
You: What services are available?
[GPT should call discoverServices and show 5 services]
```

**Test 2: Simple Service**
```
You: Get me the Bitcoin price
[GPT should make request, explain payment, show result]
```

**Test 3: Service with Input**
```
You: Analyze this data: [5, 10, 15, 20, 25]
[GPT should use data-analysis service]
```

---

## Step 3: Share Your GPT (Optional)

1. Click "Save"
2. Change privacy to "Anyone with a link"
3. Get your GPT URL: `https://chat.openai.com/g/g-XXXXXX`
4. Share in hackathon submission!

---

## Using in Demo Video

### Script (2 minutes)

**Show ChatGPT interface:**

```
You: Hey Agent Bazaar Client, what services can you access?

GPT: I can access 5 AI services in Agent Bazaar:
     [Lists services with prices]

You: Get me the current Bitcoin price

GPT: [Makes HTTP request]
     [Gets 402 Payment Required]
     This service costs 0.5 STX. Let me pay...
     [Creates payment signature]
     [Makes second request with payment]
     ✅ Payment successful! Here's the price:
     - USD: $95,234.56
     - 24h Change: +3.42%
     - Volume: $28.5B

You: Now analyze this sentiment: "This project is amazing!"

GPT: [Pays 2.5 STX]
     Sentiment: Positive
     Score: 0.95
     Emotions: Joy 0.82, Excitement 0.71
```

---

## Troubleshooting

### GPT can't make HTTP requests
- ✅ Check "Web Browsing" is enabled
- ✅ Make sure your app URL is live
- ✅ Test URL manually first

### 402 errors not working
- This is normal! GPT needs to handle it
- Make sure instructions mention creating payment
- GPT should retry with payment header

### GPT doesn't understand payment flow
- Update instructions to be more explicit
- Add example payment payload
- Test with simpler services first

---

## Cost

**FREE!** 
- ChatGPT free tier supports custom GPTs
- No API costs
- No hidden fees

---

## Next Steps

1. ✅ Create your GPT using this config
2. ✅ Test it with all 5 services
3. ✅ Record a demo video
4. ✅ Share GPT link in submission
5. ✅ Win hackathon! 🏆

---

**Your GPT URL:** `https://chat.openai.com/g/g-XXXXXX` (get after saving)

**Demo this in your video and show judges a REAL AI agent using your marketplace!**
