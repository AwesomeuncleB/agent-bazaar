/**
 * FREE Autonomous AI Agent for Agent Bazaar
 * Uses OpenAI's FREE tier ($5 credits on signup)
 * 
 * This agent can:
 * - Discover services autonomously
 * - Decide which service to use
 * - Create payments
 * - Call services
 * - Analyze results
 */

import OpenAI from 'openai';
import fetch from 'node-fetch';

// Initialize OpenAI with FREE tier
// Get your free API key: https://platform.openai.com/signup
// You get $5 free credits (lasts months!)
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

const BAZAAR_URL = process.env.BAZAAR_URL || 'http://localhost:3000';

class AutonomousAgent {
  constructor(name) {
    this.name = name;
    this.memory = [];
    this.budget = {
      sBTC: 0.01,
      STX: 100,
      USDCx: 50
    };
  }

  async think(prompt) {
    console.log(`\n🤔 ${this.name} is thinking...`);
    
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini", // FREE tier model
      messages: [
        {
          role: "system",
          content: `You are an autonomous AI agent named ${this.name}. 
You can discover and use services from Agent Bazaar marketplace.
You have a budget and make smart decisions about which services to use.
You respond in JSON format.`
        },
        ...this.memory,
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7
    });

    const thought = response.choices[0].message.content;
    this.memory.push({ role: "assistant", content: thought });
    
    console.log(`💭 ${this.name}: ${thought}`);
    return thought;
  }

  async discoverServices() {
    console.log(`\n🔍 ${this.name}: Discovering services...`);
    
    const response = await fetch(`${BAZAAR_URL}/api/services`);
    const data = await response.json();
    
    console.log(`✅ Found ${data.count} services`);
    
    // Ask AI to analyze services
    const analysis = await this.think(`
      I discovered these services in the marketplace:
      ${JSON.stringify(data.services, null, 2)}
      
      Which service would be most useful for getting current market data?
      Respond with JSON: { "service": "service-name", "reason": "why" }
    `);

    return data.services;
  }

  async callService(serviceName, input = null) {
    console.log(`\n📡 ${this.name}: Calling service ${serviceName}...`);
    
    const endpoint = `${BAZAAR_URL}/api/services/${serviceName}`;
    const method = input ? 'POST' : 'GET';

    // Step 1: Get payment requirements (402)
    console.log(`Step 1: Requesting service...`);
    const response1 = await fetch(endpoint, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: input ? JSON.stringify(input) : undefined
    });

    if (response1.status === 402) {
      const paymentRequired = await response1.json();
      console.log(`💳 Payment required: ${JSON.stringify(paymentRequired.accepts[0].extra)}`);

      // Step 2: Create payment
      const payment = this.createPayment(paymentRequired);
      console.log(`✅ Payment created: ${payment.accepted.extra.token}`);

      // Step 3: Call service with payment
      console.log(`Step 2: Calling service with payment...`);
      const response2 = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'X-PAYMENT-SIGNATURE': Buffer.from(JSON.stringify(payment)).toString('base64')
        },
        body: input ? JSON.stringify(input) : undefined
      });

      const result = await response2.json();
      console.log(`✅ Service delivered!`);
      
      return result;
    }

    return await response1.json();
  }

  createPayment(paymentRequired) {
    // Choose payment method based on budget
    const requirement = paymentRequired.accepts.find(a => {
      const token = a.extra.token;
      return this.budget[token] > 0;
    }) || paymentRequired.accepts[0];

    return {
      x402Version: 2,
      resource: paymentRequired.resource,
      accepted: requirement,
      payload: {
        from: `ST1AGENT${this.name.toUpperCase()}`,
        signature: `agent-${this.name}-sig-${Date.now()}`,
        timestamp: Math.floor(Date.now() / 1000),
        nonce: requirement.extra.nonce
      }
    };
  }

  async analyzeWithAI(data, question) {
    console.log(`\n🧠 ${this.name}: Analyzing data with AI...`);
    
    const analysis = await this.think(`
      I received this data from a service:
      ${JSON.stringify(data, null, 2)}
      
      ${question}
      
      Provide a brief, actionable analysis.
    `);

    return analysis;
  }
}

// ===== DEMO SCENARIOS =====

async function scenario1_PriceCheck() {
  console.log('\n' + '='.repeat(60));
  console.log('SCENARIO 1: Agent checks Bitcoin price autonomously');
  console.log('='.repeat(60));

  const agent = new AutonomousAgent('PriceBot');
  
  // Agent discovers services
  const services = await agent.discoverServices();
  
  // Agent calls Bitcoin price service
  const priceData = await agent.callService('bitcoin-price');
  
  // Agent analyzes the data
  const analysis = await agent.analyzeWithAI(
    priceData,
    'Should I buy Bitcoin now based on this data? Consider the 24h change.'
  );
  
  console.log('\n📊 Final Analysis:', analysis);
}

async function scenario2_DataAnalysis() {
  console.log('\n' + '='.repeat(60));
  console.log('SCENARIO 2: Agent analyzes custom dataset');
  console.log('='.repeat(60));

  const agent = new AutonomousAgent('DataBot');
  
  // Agent prepares data
  const myData = {
    values: [45, 67, 89, 23, 56, 78, 90, 34, 67, 89]
  };
  
  // Agent calls data analysis service
  const analysis = await agent.callService('data-analysis', myData);
  
  // Agent interprets results
  const interpretation = await agent.analyzeWithAI(
    analysis,
    'What insights can you draw from this statistical analysis?'
  );
  
  console.log('\n📊 Agent Interpretation:', interpretation);
}

async function scenario3_SentimentAnalysis() {
  console.log('\n' + '='.repeat(60));
  console.log('SCENARIO 3: Agent analyzes market sentiment');
  console.log('='.repeat(60));

  const agent = new AutonomousAgent('SentimentBot');
  
  // Agent has some text to analyze
  const marketNews = {
    text: `Bitcoin reaches new all-time high! Investors are extremely 
    bullish on cryptocurrency markets. Major institutions are buying heavily.`
  };
  
  // Agent calls sentiment service
  const sentiment = await agent.callService('sentiment-analysis', marketNews);
  
  // Agent makes decision based on sentiment
  const decision = await agent.analyzeWithAI(
    sentiment,
    `Based on this sentiment analysis, should I increase my crypto holdings? 
    Provide a yes/no answer with reasoning.`
  );
  
  console.log('\n🎯 Agent Decision:', decision);
}

async function scenario4_MultiServiceWorkflow() {
  console.log('\n' + '='.repeat(60));
  console.log('SCENARIO 4: Agent uses multiple services in workflow');
  console.log('='.repeat(60));

  const agent = new AutonomousAgent('WorkflowBot');
  
  // Step 1: Check Bitcoin price
  console.log('\n--- Step 1: Getting Bitcoin price ---');
  const price = await agent.callService('bitcoin-price');
  
  // Step 2: Analyze price data
  console.log('\n--- Step 2: Analyzing price trend ---');
  const priceAnalysis = await agent.callService('data-analysis', {
    values: [95000, 96000, 94500, 97000, price.result.price.usd]
  });
  
  // Step 3: Check sentiment
  console.log('\n--- Step 3: Checking market sentiment ---');
  const sentiment = await agent.callService('sentiment-analysis', {
    text: `Bitcoin is trading at $${price.result.price.usd} with ${price.result.price.change24h} change.`
  });
  
  // Step 4: Make final decision
  const finalDecision = await agent.analyzeWithAI(
    { price, priceAnalysis, sentiment },
    `I've gathered price data, statistical analysis, and sentiment. 
    Should I buy, sell, or hold Bitcoin? Provide clear recommendation.`
  );
  
  console.log('\n🎯 Final Recommendation:', finalDecision);
}

// ===== RUN DEMO =====

async function main() {
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║         AUTONOMOUS AI AGENT DEMO - AGENT BAZAAR           ║
║                    100% FREE VERSION                      ║
╠═══════════════════════════════════════════════════════════╣
║  Using OpenAI FREE tier ($5 credits on signup)            ║
║  No Claude subscription needed!                           ║
║  No MCP setup required!                                   ║
╚═══════════════════════════════════════════════════════════╝
  `);

  if (!process.env.OPENAI_API_KEY) {
    console.log(`
❌ ERROR: OPENAI_API_KEY not found!

To get your FREE API key:
1. Go to: https://platform.openai.com/signup
2. Sign up (free account)
3. Get $5 free credits
4. Copy API key
5. Add to .env: OPENAI_API_KEY=sk-...

Then run: node src/agents/free-ai-agent.js
    `);
    return;
  }

  try {
    // Run all scenarios
    await scenario1_PriceCheck();
    await scenario2_DataAnalysis();
    await scenario3_SentimentAnalysis();
    await scenario4_MultiServiceWorkflow();

    console.log(`\n
╔═══════════════════════════════════════════════════════════╗
║                    ✅ DEMO COMPLETE!                      ║
╠═══════════════════════════════════════════════════════════╣
║  The agent autonomously:                                  ║
║  ✓ Discovered services                                    ║
║  ✓ Made payment decisions                                 ║
║  ✓ Called multiple services                               ║
║  ✓ Analyzed results with AI                               ║
║  ✓ Made informed decisions                                ║
║                                                           ║
║  All using FREE OpenAI tier! 🎉                          ║
╚═══════════════════════════════════════════════════════════╝
    `);

  } catch (error) {
    console.error('\n❌ Error:', error.message);
    console.log('\nMake sure Agent Bazaar server is running:');
    console.log('  npm run dev');
  }
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}

export { AutonomousAgent };
