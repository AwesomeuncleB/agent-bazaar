/**
 * Example Agent Services
 * Demo services for the Agent Bazaar marketplace
 */

import crypto from 'crypto';

export class DataAnalysisService {
  constructor() {
    this.id = 'data-analysis-001';
    this.name = 'Data Analysis Service';
    this.description = 'Analyzes datasets and provides statistical insights';
    this.pricing = {
      sbtc: 0.001,  // 0.001 sBTC per analysis
      stx: 5.0,     // 5 STX per analysis
      usdcx: 1.5    // $1.50 per analysis
    };
  }

  async analyze(data) {
    // Simulate data analysis
    await this.sleep(500);

    const numbers = data.values || [];
    
    return {
      serviceId: this.id,
      serviceName: this.name,
      timestamp: new Date().toISOString(),
      result: {
        count: numbers.length,
        sum: numbers.reduce((a, b) => a + b, 0),
        mean: numbers.reduce((a, b) => a + b, 0) / numbers.length,
        median: this.calculateMedian(numbers),
        min: Math.min(...numbers),
        max: Math.max(...numbers),
        range: Math.max(...numbers) - Math.min(...numbers)
      },
      metadata: {
        processingTime: '500ms',
        dataPoints: numbers.length
      }
    };
  }

  calculateMedian(arr) {
    const sorted = [...arr].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 === 0
      ? (sorted[mid - 1] + sorted[mid]) / 2
      : sorted[mid];
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export class ImageGenerationService {
  constructor() {
    this.id = 'image-gen-001';
    this.name = 'AI Image Generation';
    this.description = 'Generates images from text descriptions using AI';
    this.pricing = {
      sbtc: 0.002,  // 0.002 sBTC per image
      stx: 10.0,    // 10 STX per image
      usdcx: 2.5    // $2.50 per image
    };
  }

  async generate(prompt) {
    // Simulate image generation
    await this.sleep(1000);

    const imageId = crypto.randomUUID();
    const mockImageUrl = `https://placeholder.co/600x400/6366f1/white?text=${encodeURIComponent(prompt.substring(0, 20))}`;

    return {
      serviceId: this.id,
      serviceName: this.name,
      timestamp: new Date().toISOString(),
      result: {
        imageId: imageId,
        imageUrl: mockImageUrl,
        prompt: prompt,
        dimensions: { width: 600, height: 400 },
        format: 'PNG'
      },
      metadata: {
        model: 'stable-diffusion-xl',
        processingTime: '1000ms',
        seed: Math.floor(Math.random() * 1000000)
      }
    };
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export class ResearchSummaryService {
  constructor() {
    this.id = 'research-sum-001';
    this.name = 'Research Summarization';
    this.description = 'Summarizes research papers and technical documents';
    this.pricing = {
      sbtc: 0.0015, // 0.0015 sBTC per summary
      stx: 7.5,     // 7.5 STX per summary
      usdcx: 2.0    // $2.00 per summary
    };
  }

  async summarize(text) {
    // Simulate AI summarization
    await this.sleep(800);

    const wordCount = text.split(/\s+/).length;
    const sentences = text.split(/[.!?]+/).filter(s => s.trim());
    
    // Simple extractive summary (first 3 sentences)
    const summary = sentences.slice(0, 3).join('. ') + '.';

    return {
      serviceId: this.id,
      serviceName: this.name,
      timestamp: new Date().toISOString(),
      result: {
        summary: summary,
        keyPoints: [
          'Main finding from research',
          'Supporting evidence',
          'Methodology highlights',
          'Conclusion and implications'
        ],
        statistics: {
          originalLength: wordCount,
          summaryLength: summary.split(/\s+/).length,
          compressionRatio: (summary.split(/\s+/).length / wordCount * 100).toFixed(1) + '%'
        }
      },
      metadata: {
        processingTime: '800ms',
        model: 'gpt-4-turbo'
      }
    };
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export class BitcoinPriceOracleService {
  constructor() {
    this.id = 'btc-oracle-001';
    this.name = 'Bitcoin Price Oracle';
    this.description = 'Provides real-time Bitcoin price data from multiple sources';
    this.pricing = {
      sbtc: 0.0001, // 0.0001 sBTC per query
      stx: 0.5,     // 0.5 STX per query
      usdcx: 0.1    // $0.10 per query
    };
  }

  async getPrice() {
    // Simulate price fetch
    await this.sleep(200);

    // Mock price with some variance
    const basePrice = 95000;
    const variance = (Math.random() - 0.5) * 1000;
    const price = basePrice + variance;

    return {
      serviceId: this.id,
      serviceName: this.name,
      timestamp: new Date().toISOString(),
      result: {
        price: {
          usd: price.toFixed(2),
          change24h: (Math.random() * 10 - 5).toFixed(2) + '%',
          volume24h: '28.5B',
          marketCap: '1.87T'
        },
        sources: [
          { exchange: 'Coinbase', price: (price + Math.random() * 100).toFixed(2) },
          { exchange: 'Binance', price: (price - Math.random() * 100).toFixed(2) },
          { exchange: 'Kraken', price: (price + Math.random() * 50).toFixed(2) }
        ],
        aggregation: 'volume-weighted-average'
      },
      metadata: {
        processingTime: '200ms',
        lastUpdate: new Date().toISOString(),
        dataFreshness: 'real-time'
      }
    };
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export class SentimentAnalysisService {
  constructor() {
    this.id = 'sentiment-001';
    this.name = 'Sentiment Analysis';
    this.description = 'Analyzes text sentiment and emotional tone';
    this.pricing = {
      sbtc: 0.0005,
      stx: 2.5,
      usdcx: 0.75
    };
  }

  async analyze(text) {
    await this.sleep(300);

    // Simple sentiment analysis
    const positiveWords = ['good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic'];
    const negativeWords = ['bad', 'terrible', 'awful', 'horrible', 'poor', 'disappointing'];
    
    const words = text.toLowerCase().split(/\s+/);
    const positiveCount = words.filter(w => positiveWords.includes(w)).length;
    const negativeCount = words.filter(w => negativeWords.includes(w)).length;
    
    let sentiment = 'neutral';
    let score = 0;
    
    if (positiveCount > negativeCount) {
      sentiment = 'positive';
      score = Math.min((positiveCount / words.length) * 10, 1);
    } else if (negativeCount > positiveCount) {
      sentiment = 'negative';
      score = -Math.min((negativeCount / words.length) * 10, 1);
    }

    return {
      serviceId: this.id,
      serviceName: this.name,
      timestamp: new Date().toISOString(),
      result: {
        sentiment: sentiment,
        score: score.toFixed(3),
        confidence: (0.7 + Math.random() * 0.3).toFixed(2),
        emotions: {
          joy: (Math.random() * 0.5).toFixed(2),
          sadness: (Math.random() * 0.3).toFixed(2),
          anger: (Math.random() * 0.2).toFixed(2),
          surprise: (Math.random() * 0.4).toFixed(2)
        }
      },
      metadata: {
        processingTime: '300ms',
        wordCount: words.length
      }
    };
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// Service factory
export function createService(serviceId) {
  const services = {
    'data-analysis-001': new DataAnalysisService(),
    'image-gen-001': new ImageGenerationService(),
    'research-sum-001': new ResearchSummaryService(),
    'btc-oracle-001': new BitcoinPriceOracleService(),
    'sentiment-001': new SentimentAnalysisService()
  };

  return services[serviceId] || null;
}

export function getAllServices() {
  return [
    new DataAnalysisService(),
    new ImageGenerationService(),
    new ResearchSummaryService(),
    new BitcoinPriceOracleService(),
    new SentimentAnalysisService()
  ];
}
