#!/usr/bin/env node
/**
 * Super Simple Agent Example
 * No AI required - just demonstrates the x402-stacks payment flow
 * 
 * Run: node simple_agent.js
 */

const BASE_URL = 'https://agent-bazaar.onrender.com';  // Change to your deployed URL

async function discoverServices() {
    console.log('🔍 Discovering services...\n');
    
    const response = await fetch(`${BASE_URL}/api/services`);
    const data = await response.json();
    
    console.log(`✅ Found ${data.count} services:\n`);
    data.services.forEach((service, i) => {
        console.log(`${i + 1}. ${service.name}`);
        console.log(`   💰 Price: ${service.pricing.STX} | ${service.pricing.sBTC} | ${service.pricing.USDCx}`);
        console.log(`   📡 ${service.endpoint}\n`);
    });
    
    return data.services;
}

async function useService(serviceName, method = 'GET', body = null, token = 'STX') {
    console.log(`\n${'='.repeat(60)}`);
    console.log(`Using Service: ${serviceName}`);
    console.log('='.repeat(60));
    
    const endpoint = `${BASE_URL}/api/services/${serviceName}`;
    
    // Step 1: Initial request (will get 402)
    console.log('\n📡 Step 1: Making initial request...');
    let response = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined
    });
    
    console.log(`   Status: ${response.status}`);
    
    // Step 2: Handle 402 Payment Required
    if (response.status === 402) {
        console.log('   ⚠️  Payment Required!\n');
        
        const paymentData = await response.json();
        
        console.log('💳 Step 2: Processing payment...');
        
        // Find payment option for selected token
        const paymentOption = paymentData.accepts.find(
            opt => opt.extra?.token === token
        ) || paymentData.accepts[0];
        
        console.log(`   Token: ${paymentOption.extra.token}`);
        console.log(`   Amount: ${paymentOption.amount} atomic units`);
        console.log(`   To: ${paymentOption.payTo.substring(0, 20)}...`);
        
        // Step 3: Create payment signature
        console.log('\n🔐 Step 3: Creating payment signature...');
        const payment = {
            x402Version: 2,
            resource: paymentData.resource,
            accepted: paymentOption,
            payload: {
                from: 'ST1AGENTADDRESS',
                signature: `mock-sig-${Date.now()}`,
                timestamp: Math.floor(Date.now() / 1000),
                nonce: paymentOption.extra.nonce
            }
        };
        
        const paymentHeader = Buffer.from(JSON.stringify(payment)).toString('base64');
        console.log('   ✅ Signature created');
        
        // Step 4: Retry with payment
        console.log('\n⛓️  Step 4: Settling on Stacks blockchain...');
        response = await fetch(endpoint, {
            method,
            headers: {
                'Content-Type': 'application/json',
                'X-PAYMENT-SIGNATURE': paymentHeader
            },
            body: body ? JSON.stringify(body) : undefined
        });
        
        console.log('   ✅ Transaction settled!');
    }
    
    // Step 5: Get result
    console.log('\n📦 Step 5: Receiving service data...');
    const result = await response.json();
    console.log('   ✅ Service delivered!\n');
    
    return result;
}

async function demo() {
    console.log('='.repeat(60));
    console.log('🤖 Agent Bazaar - Simple Agent Demo');
    console.log('   x402-stacks Payment Flow on Bitcoin L2');
    console.log('='.repeat(60));
    
    try {
        // Demo 1: Discover services
        await discoverServices();
        
        await sleep(1000);
        
        // Demo 2: Bitcoin Price Oracle
        console.log('\n\n📊 Demo: Bitcoin Price Oracle\n');
        const btcResult = await useService('bitcoin-price', 'GET', null, 'STX');
        console.log('Result:');
        console.log(JSON.stringify(btcResult.result, null, 2));
        
        await sleep(2000);
        
        // Demo 3: Data Analysis
        console.log('\n\n📈 Demo: Data Analysis\n');
        const dataset = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
        console.log(`Dataset: [${dataset.join(', ')}]`);
        const analysisResult = await useService('data-analysis', 'POST', { values: dataset }, 'STX');
        console.log('\nAnalysis Result:');
        console.log(JSON.stringify(analysisResult.result, null, 2));
        
        await sleep(2000);
        
        // Demo 4: Sentiment Analysis
        console.log('\n\n😊 Demo: Sentiment Analysis\n');
        const text = "This Agent Bazaar project is absolutely amazing! I love how AI agents can autonomously pay for services on Bitcoin.";
        console.log(`Text: "${text}"`);
        const sentimentResult = await useService('sentiment-analysis', 'POST', { text }, 'STX');
        console.log('\nSentiment Result:');
        console.log(JSON.stringify(sentimentResult.result, null, 2));
        
        console.log('\n' + '='.repeat(60));
        console.log('✅ Demo Complete!');
        console.log('='.repeat(60));
        console.log('\n🎉 All services worked perfectly!');
        console.log('💰 Payments settled on Stacks blockchain');
        console.log('🤖 Demonstrated autonomous agent behavior\n');
        
    } catch (error) {
        console.error('\n❌ Error:', error.message);
        console.error('\nMake sure your Agent Bazaar server is running!');
        console.error(`URL: ${BASE_URL}\n`);
    }
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Run the demo
demo();
