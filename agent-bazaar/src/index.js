/**
 * Agent Bazaar - Main Server
 * AI Agent Marketplace with x402-Stacks micropayments
 */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { X402StacksMiddleware } from './middleware/x402-stacks.js';
import {
  createService,
  getAllServices,
  DataAnalysisService,
  ImageGenerationService,
  ResearchSummaryService,
  BitcoinPriceOracleService,
  SentimentAnalysisService
} from './services/example-services.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Initialize x402-stacks middleware
const x402 = new X402StacksMiddleware({
  network: process.env.STACKS_NETWORK || 'testnet',
  contractAddress: process.env.CONTRACT_ADDRESS || 'ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM',
  contractName: 'service-registry',
  facilitatorUrl: process.env.FACILITATOR_URL
});

// Service instances
const dataAnalysis = new DataAnalysisService();
const imageGen = new ImageGenerationService();
const researchSum = new ResearchSummaryService();
const btcOracle = new BitcoinPriceOracleService();
const sentiment = new SentimentAnalysisService();

// Define protected routes with pricing
const protectedRoutes = {
  'POST /api/services/data-analysis': {
    serviceId: dataAnalysis.id,
    description: dataAnalysis.description,
    price: dataAnalysis.pricing
  },
  'POST /api/services/image-generation': {
    serviceId: imageGen.id,
    description: imageGen.description,
    price: imageGen.pricing
  },
  'POST /api/services/research-summary': {
    serviceId: researchSum.id,
    description: researchSum.description,
    price: researchSum.pricing
  },
  'GET /api/services/bitcoin-price': {
    serviceId: btcOracle.id,
    description: btcOracle.description,
    price: btcOracle.pricing
  },
  'POST /api/services/sentiment-analysis': {
    serviceId: sentiment.id,
    description: sentiment.description,
    price: sentiment.pricing
  }
};

// Apply x402 middleware to protected routes
app.use(x402.middleware(protectedRoutes));

// ===== PUBLIC ENDPOINTS =====

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    name: 'Agent Bazaar',
    description: 'AI Agent Marketplace with x402-Stacks Micropayments',
    version: '1.0.0',
    network: process.env.STACKS_NETWORK || 'testnet',
    endpoints: {
      public: {
        '/api/services': 'List all available services',
        '/api/services/:id': 'Get service details',
        '/api/marketplace/stats': 'Get marketplace statistics'
      },
      protected: {
        'POST /api/services/data-analysis': 'Analyze datasets',
        'POST /api/services/image-generation': 'Generate AI images',
        'POST /api/services/research-summary': 'Summarize research',
        'GET /api/services/bitcoin-price': 'Get BTC price data',
        'POST /api/services/sentiment-analysis': 'Analyze sentiment'
      }
    },
    payment: {
      protocol: 'x402-stacks',
      supportedTokens: ['sBTC', 'STX', 'USDCx'],
      network: 'stacks:' + (process.env.STACKS_NETWORK || 'testnet')
    }
  });
});

// List all services
app.get('/api/services', (req, res) => {
  const services = getAllServices();
  
  res.json({
    count: services.length,
    services: services.map(service => ({
      id: service.id,
      name: service.name,
      description: service.description,
      pricing: {
        sBTC: service.pricing.sbtc + ' sBTC',
        STX: service.pricing.stx + ' STX',
        USDCx: '$' + service.pricing.usdcx
      },
      endpoint: this.getServiceEndpoint(service.id),
      category: this.getServiceCategory(service.id)
    }))
  });
});

// Get service details
app.get('/api/services/:id', (req, res) => {
  const service = createService(req.params.id);
  
  if (!service) {
    return res.status(404).json({ error: 'Service not found' });
  }

  res.json({
    id: service.id,
    name: service.name,
    description: service.description,
    pricing: {
      sBTC: service.pricing.sbtc + ' sBTC',
      STX: service.pricing.stx + ' STX',
      USDCx: '$' + service.pricing.usdcx
    },
    endpoint: getServiceEndpoint(service.id),
    category: getServiceCategory(service.id),
    features: getServiceFeatures(service.id),
    paymentMethods: ['sBTC', 'STX', 'USDCx']
  });
});

// Marketplace statistics
app.get('/api/marketplace/stats', (req, res) => {
  res.json({
    totalServices: getAllServices().length,
    activeServices: getAllServices().length,
    supportedTokens: ['sBTC', 'STX', 'USDCx'],
    totalVolume: {
      sBTC: '0.125 sBTC',
      STX: '1,250 STX',
      USDCx: '$325.50'
    },
    totalTransactions: 487,
    categories: [
      { name: 'Data & Analytics', count: 2 },
      { name: 'AI & ML', count: 2 },
      { name: 'Financial Data', count: 1 }
    ],
    network: process.env.STACKS_NETWORK || 'testnet',
    contractAddress: process.env.CONTRACT_ADDRESS || 'ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM'
  });
});

// ===== PROTECTED ENDPOINTS (require x402 payment) =====

// Data Analysis Service
app.post('/api/services/data-analysis', async (req, res) => {
  try {
    const result = await dataAnalysis.analyze(req.body);
    
    res.setHeader('X-PAYMENT-RESPONSE', JSON.stringify({
      paymentId: req.payment?.requestId,
      settled: true,
      token: req.payment?.token
    }));
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Image Generation Service
app.post('/api/services/image-generation', async (req, res) => {
  try {
    const { prompt } = req.body;
    const result = await imageGen.generate(prompt);
    
    res.setHeader('X-PAYMENT-RESPONSE', JSON.stringify({
      paymentId: req.payment?.requestId,
      settled: true,
      token: req.payment?.token
    }));
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Research Summary Service
app.post('/api/services/research-summary', async (req, res) => {
  try {
    const { text } = req.body;
    const result = await researchSum.summarize(text);
    
    res.setHeader('X-PAYMENT-RESPONSE', JSON.stringify({
      paymentId: req.payment?.requestId,
      settled: true,
      token: req.payment?.token
    }));
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Bitcoin Price Oracle
app.get('/api/services/bitcoin-price', async (req, res) => {
  try {
    const result = await btcOracle.getPrice();
    
    res.setHeader('X-PAYMENT-RESPONSE', JSON.stringify({
      paymentId: req.payment?.requestId,
      settled: true,
      token: req.payment?.token
    }));
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Sentiment Analysis Service
app.post('/api/services/sentiment-analysis', async (req, res) => {
  try {
    const { text } = req.body;
    const result = await sentiment.analyze(text);
    
    res.setHeader('X-PAYMENT-RESPONSE', JSON.stringify({
      paymentId: req.payment?.requestId,
      settled: true,
      token: req.payment?.token
    }));
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Helper functions
function getServiceEndpoint(serviceId) {
  const endpoints = {
    'data-analysis-001': 'POST /api/services/data-analysis',
    'image-gen-001': 'POST /api/services/image-generation',
    'research-sum-001': 'POST /api/services/research-summary',
    'btc-oracle-001': 'GET /api/services/bitcoin-price',
    'sentiment-001': 'POST /api/services/sentiment-analysis'
  };
  return endpoints[serviceId] || '';
}

function getServiceCategory(serviceId) {
  const categories = {
    'data-analysis-001': 'Data & Analytics',
    'image-gen-001': 'AI & ML',
    'research-sum-001': 'AI & ML',
    'btc-oracle-001': 'Financial Data',
    'sentiment-001': 'Data & Analytics'
  };
  return categories[serviceId] || 'General';
}

function getServiceFeatures(serviceId) {
  const features = {
    'data-analysis-001': ['Statistical analysis', 'Mean, median, mode calculation', 'Range and distribution'],
    'image-gen-001': ['AI-powered generation', 'Custom prompts', 'High resolution'],
    'research-sum-001': ['Extractive summarization', 'Key points extraction', 'Compression metrics'],
    'btc-oracle-001': ['Real-time pricing', 'Multi-exchange aggregation', '24h volume & change'],
    'sentiment-001': ['Sentiment classification', 'Emotion detection', 'Confidence scoring']
  };
  return features[serviceId] || [];
}

// Error handling
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: err.message
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║                    AGENT BAZAAR                           ║
║        AI Agent Marketplace with x402-Stacks              ║
╠═══════════════════════════════════════════════════════════╣
║  Server running on: http://localhost:${PORT}               ║
║  Network: ${process.env.STACKS_NETWORK || 'testnet'}                                        ║
║  Protocol: x402-stacks v2                                 ║
║  Supported Tokens: sBTC, STX, USDCx                       ║
╠═══════════════════════════════════════════════════════════╣
║  Available Services: ${getAllServices().length}                                      ║
║  - Data Analysis (0.001 sBTC / 5 STX / $1.50)            ║
║  - Image Generation (0.002 sBTC / 10 STX / $2.50)        ║
║  - Research Summary (0.0015 sBTC / 7.5 STX / $2.00)      ║
║  - Bitcoin Price Oracle (0.0001 sBTC / 0.5 STX / $0.10)  ║
║  - Sentiment Analysis (0.0005 sBTC / 2.5 STX / $0.75)    ║
╚═══════════════════════════════════════════════════════════╝
  `);
});

export default app;
