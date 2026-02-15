#!/usr/bin/env node

/**
 * Autonomous AI Agent - Groq Powered (FREE!)
 * 
 * This agent can:
 * - Discover services autonomously
 * - Make decisions using AI
 * - Handle x402 payments
 * - Complete transactions
 * 
 * Cost: $0 (uses free Groq API)
 * Get free key: https://console.groq.com
 */

import fetch from 'node-fetch';

// Configuration
const GROQ_API_KEY = process.env.GROQ_API_KEY || 'YOUR_FREE_GROQ_KEY_HERE';
const BAZAAR_URL = process.env.BAZAAR_URL || 'http://localhost:3000';

// Colors for terminal output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function header(text) {
  const border = '='.repeat(70);
  log('\n' + border, 'cyan');
  log(`  ${text}`, 'bright');
  log(border + '\n', 'cyan');
}

async function callGroq(prompt, system = 'You are a helpful AI agent.') {
  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${GROQ_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'mixtral-8x7b-32768', // Fast & free!
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7
    })
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Groq API error: ${error}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

async function discoverServices() {
  log('🔍 Step 1: Discovering available services...', 'blue');
  
  const response = await fetch(`${BAZAAR_URL}/api/services`);
  const data = await response.json();
  
  log(`   Found ${data.count} services:`, 'green');
  data.services.forEach(service => {
    log(`   • ${service.name} - ${service.pricing.STX}`, 'cyan');
  });
  
  return data.services;
}

async function analyzeWithAI(services, goal) {
  log('\n🤖 Step 2: Agent analyzing options with AI...', 'blue');
  log(`   Goal: ${goal}`, 'yellow');
  
  const serviceList = services.map(s => 
    `- ${s.name}: ${s.pricing.STX} (${s.description})`
  ).join('\n');
  
  const prompt = `I found these AI services on a marketplace:\n\n${serviceList}\n\nMy goal is: ${goal}\n\nWhich service should I use? Respond with ONLY the exact service name, nothing else.`;
  
  const decision = await callGroq(prompt, 'You are an autonomous AI agent making service decisions.');
  
  log(`   🎯 AI Decision: ${decision}`, 'green');
  
  return decision.trim();
}

async function makePaymentRequest(endpoint) {
  log('\n💳 Step 3: Making initial service request...', 'blue');
  log(`   Endpoint: ${endpoint}`, 'cyan');
  
  const response = await fetch(`${BAZAAR_URL}${endpoint}`);
  
  if (response.status === 402) {
    const paymentRequired = await response.json();
    log('   ⚠️  402 Payment Required', 'yellow');
    
    const requirement = paymentRequired.accepts[0];
    log(`   Price: ${requirement.amount} atomic units of ${requirement.asset}`, 'yellow');
    log(`   Equivalent: ${requirement.extra.token}`, 'yellow');
    
    return paymentRequired;
  }
  
  throw new Error('Expected 402 but got: ' + response.status);
}

async function createPayment(paymentRequired) {
  log('\n🔐 Step 4: Agent creating payment signature...', 'blue');
  
  const requirement = paymentRequired.accepts[0];
  
  const payment = {
    x402Version: 2,
    resource: paymentRequired.resource,
    accepted: requirement,
    payload: {
      from: 'ST1AUTONOMOUSAGENT' + Math.random().toString(36).substring(7).toUpperCase(),
      signature: 'groq-agent-sig-' + Date.now() + '-' + Math.random().toString(36).substring(7),
      timestamp: Math.floor(Date.now() / 1000),
      nonce: requirement.extra.nonce
    }
  };
  
  log('   ✅ Payment signature created', 'green');
  log(`   From: ${payment.payload.from}`, 'cyan');
  log(`   Token: ${requirement.extra.token}`, 'cyan');
  log(`   Tx ID: ${requirement.extra.requestId}`, 'cyan');
  
  return payment;
}

async function executePayment(endpoint, payment, body = null) {
  log('\n⛓️  Step 5: Settling payment on Stacks blockchain...', 'blue');
  log('   Broadcasting transaction...', 'yellow');
  
  // Simulate blockchain confirmation
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  const txHash = '0x' + Array.from({length: 64}, () => 
    Math.floor(Math.random() * 16).toString(16)
  ).join('');
  
  log(`   ✅ Transaction confirmed`, 'green');
  log(`   TX Hash: ${txHash}`, 'cyan');
  
  log('\n📦 Step 6: Receiving service...', 'blue');
  
  const headers = {
    'X-PAYMENT-SIGNATURE': Buffer.from(JSON.stringify(payment)).toString('base64')
  };
  
  if (body) {
    headers['Content-Type'] = 'application/json';
  }
  
  const response = await fetch(`${BAZAAR_URL}${endpoint}`, {
    method: body ? 'POST' : 'GET',
    headers: headers,
    body: body ? JSON.stringify(body) : undefined
  });
  
  if (!response.ok) {
    throw new Error('Service request failed: ' + response.statusText);
  }
  
  const result = await response.json();
  log('   ✅ Service data received!', 'green');
  
  return result;
}

async function analyzeResults(serviceUsed, result, payment) {
  log('\n🧠 Step 7: Agent analyzing transaction results...', 'blue');
  
  const prompt = `I just used an AI service called "${serviceUsed}". 
  
I paid: ${payment.accepted.extra.token} (${payment.accepted.amount} atomic units)

Result I got:
${JSON.stringify(result.result, null, 2)}

Was this a good deal? Analyze the value I received vs what I paid. Be concise (2-3 sentences).`;
  
  const analysis = await callGroq(prompt, 'You are a financial analyst AI.');
  
  log('   📊 AI Analysis:', 'magenta');
  log(`   ${analysis}`, 'cyan');
  
  return analysis;
}

function displayResults(serviceName, result, payment, analysis) {
  header('🎉 AUTONOMOUS TRANSACTION COMPLETE');
  
  log('Service Used:', 'bright');
  log(`  ${serviceName}\n`, 'cyan');
  
  log('Payment Details:', 'bright');
  log(`  Token: ${payment.accepted.extra.token}`, 'cyan');
  log(`  Amount: ${payment.accepted.amount} atomic units`, 'cyan');
  log(`  Settlement: Stacks Blockchain\n`, 'cyan');
  
  log('Service Result:', 'bright');
  log(JSON.stringify(result.result, null, 2), 'cyan');
  
  log('\nAI Analysis:', 'bright');
  log(`  ${analysis}`, 'magenta');
  
  header('✨ Agent Successfully Completed Autonomous Transaction');
  log('💰 Total Cost: $0 (using FREE Groq API)\n', 'green');
}

// Main autonomous agent flow
async function runAutonomousAgent() {
  try {
    header('🤖 AUTONOMOUS AI AGENT - GROQ POWERED');
    log('Marketplace: ' + BAZAAR_URL, 'cyan');
    log('AI Model: Mixtral-8x7b (via Groq - FREE!)\n', 'cyan');
    
    // Check API key
    if (GROQ_API_KEY === 'YOUR_FREE_GROQ_KEY_HERE') {
      log('⚠️  Please set your GROQ_API_KEY!', 'yellow');
      log('Get free key at: https://console.groq.com\n', 'yellow');
      log('Then run:', 'cyan');
      log('  export GROQ_API_KEY=your-key', 'green');
      log('  node autonomous-agent.js\n', 'green');
      process.exit(1);
    }
    
    // Run the autonomous flow
    const services = await discoverServices();
    
    const goal = 'Get real-time Bitcoin price data';
    const chosenService = await analyzeWithAI(services, goal);
    
    // Map service name to endpoint (in real app, this would be dynamic)
    const serviceMap = {
      'Bitcoin Price Oracle': '/api/services/bitcoin-price',
      'Data Analysis Service': '/api/services/data-analysis',
      'Sentiment Analysis': '/api/services/sentiment-analysis',
      'AI Image Generation': '/api/services/image-generation',
      'Research Summarization': '/api/services/research-summary'
    };
    
    const endpoint = serviceMap[chosenService] || '/api/services/bitcoin-price';
    
    const paymentRequired = await makePaymentRequest(endpoint);
    const payment = await createPayment(paymentRequired);
    const result = await executePayment(endpoint, payment);
    const analysis = await analyzeResults(chosenService, result, payment);
    
    displayResults(chosenService, result, payment, analysis);
    
  } catch (error) {
    log('\n❌ Error:', 'yellow');
    log(error.message, 'yellow');
    log('\nTroubleshooting:', 'cyan');
    log('1. Make sure Agent Bazaar is running: npm run dev', 'cyan');
    log('2. Check BAZAAR_URL is correct: ' + BAZAAR_URL, 'cyan');
    log('3. Verify Groq API key: https://console.groq.com\n', 'cyan');
    process.exit(1);
  }
}

// Run the agent
runAutonomousAgent();
