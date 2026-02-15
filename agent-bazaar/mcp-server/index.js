#!/usr/bin/env node

/**
 * Agent Bazaar MCP Server
 * Enables Claude and other AI agents to discover and use services
 * from the Agent Bazaar marketplace
 */

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

class AgentBazaarMCPServer {
  constructor() {
    this.server = new Server(
      {
        name: 'agent-bazaar',
        version: '1.0.0',
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    this.bazaarUrl = process.env.BAZAAR_URL || 'http://localhost:3000';
    this.setupToolHandlers();
  }

  setupToolHandlers() {
    // List available tools
    this.server.setRequestHandler(ListToolsRequestSchema, async () => ({
      tools: [
        {
          name: 'discover_services',
          description: 'Discover available AI services in the Agent Bazaar marketplace',
          inputSchema: {
            type: 'object',
            properties: {
              category: {
                type: 'string',
                description: 'Filter by category (optional)',
                enum: ['Data & Analytics', 'AI & ML', 'Financial Data', 'General']
              }
            }
          },
        },
        {
          name: 'get_service_details',
          description: 'Get detailed information about a specific service',
          inputSchema: {
            type: 'object',
            properties: {
              serviceId: {
                type: 'string',
                description: 'The service ID',
              },
            },
            required: ['serviceId'],
          },
        },
        {
          name: 'analyze_data',
          description: 'Analyze dataset using the Data Analysis service (costs 0.001 sBTC / 5 STX / $1.50)',
          inputSchema: {
            type: 'object',
            properties: {
              values: {
                type: 'array',
                items: { type: 'number' },
                description: 'Array of numbers to analyze',
              },
              paymentToken: {
                type: 'string',
                enum: ['sBTC', 'STX', 'USDCx'],
                description: 'Token to use for payment',
                default: 'STX'
              }
            },
            required: ['values'],
          },
        },
        {
          name: 'generate_image',
          description: 'Generate an AI image from text description (costs 0.002 sBTC / 10 STX / $2.50)',
          inputSchema: {
            type: 'object',
            properties: {
              prompt: {
                type: 'string',
                description: 'Text description of the image to generate',
              },
              paymentToken: {
                type: 'string',
                enum: ['sBTC', 'STX', 'USDCx'],
                default: 'STX'
              }
            },
            required: ['prompt'],
          },
        },
        {
          name: 'summarize_research',
          description: 'Summarize research papers or technical documents (costs 0.0015 sBTC / 7.5 STX / $2.00)',
          inputSchema: {
            type: 'object',
            properties: {
              text: {
                type: 'string',
                description: 'The text to summarize',
              },
              paymentToken: {
                type: 'string',
                enum: ['sBTC', 'STX', 'USDCx'],
                default: 'STX'
              }
            },
            required: ['text'],
          },
        },
        {
          name: 'get_bitcoin_price',
          description: 'Get current Bitcoin price data (costs 0.0001 sBTC / 0.5 STX / $0.10)',
          inputSchema: {
            type: 'object',
            properties: {
              paymentToken: {
                type: 'string',
                enum: ['sBTC', 'STX', 'USDCx'],
                default: 'STX'
              }
            },
          },
        },
        {
          name: 'analyze_sentiment',
          description: 'Analyze sentiment and emotions in text (costs 0.0005 sBTC / 2.5 STX / $0.75)',
          inputSchema: {
            type: 'object',
            properties: {
              text: {
                type: 'string',
                description: 'The text to analyze',
              },
              paymentToken: {
                type: 'string',
                enum: ['sBTC', 'STX', 'USDCx'],
                default: 'STX'
              }
            },
            required: ['text'],
          },
        },
        {
          name: 'get_marketplace_stats',
          description: 'Get overall marketplace statistics and analytics',
          inputSchema: {
            type: 'object',
            properties: {},
          },
        },
      ],
    }));

    // Handle tool calls
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      try {
        switch (name) {
          case 'discover_services':
            return await this.discoverServices(args.category);

          case 'get_service_details':
            return await this.getServiceDetails(args.serviceId);

          case 'analyze_data':
            return await this.callService('data-analysis', args);

          case 'generate_image':
            return await this.callService('image-generation', args);

          case 'summarize_research':
            return await this.callService('research-summary', args);

          case 'get_bitcoin_price':
            return await this.callService('bitcoin-price', args);

          case 'analyze_sentiment':
            return await this.callService('sentiment-analysis', args);

          case 'get_marketplace_stats':
            return await this.getMarketplaceStats();

          default:
            throw new Error(`Unknown tool: ${name}`);
        }
      } catch (error) {
        return {
          content: [
            {
              type: 'text',
              text: `Error: ${error.message}`,
            },
          ],
        };
      }
    });
  }

  async discoverServices(category = null) {
    const response = await fetch(`${this.bazaarUrl}/api/services`);
    const data = await response.json();

    let services = data.services;
    if (category) {
      services = services.filter(s => s.category === category);
    }

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            message: `Found ${services.length} services` + (category ? ` in category "${category}"` : ''),
            services: services
          }, null, 2),
        },
      ],
    };
  }

  async getServiceDetails(serviceId) {
    const response = await fetch(`${this.bazaarUrl}/api/services/${serviceId}`);
    
    if (!response.ok) {
      throw new Error(`Service not found: ${serviceId}`);
    }

    const data = await response.json();

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(data, null, 2),
        },
      ],
    };
  }

  async callService(serviceName, args) {
    const endpoints = {
      'data-analysis': 'POST /api/services/data-analysis',
      'image-generation': 'POST /api/services/image-generation',
      'research-summary': 'POST /api/services/research-summary',
      'bitcoin-price': 'GET /api/services/bitcoin-price',
      'sentiment-analysis': 'POST /api/services/sentiment-analysis'
    };

    const [method, path] = endpoints[serviceName].split(' ');
    const url = `${this.bazaarUrl}${path}`;

    // First request without payment to get 402 response
    let response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: method === 'POST' ? JSON.stringify(args) : undefined,
    });

    if (response.status === 402) {
      // Get payment requirements
      const paymentRequired = await response.json();
      
      // Simulate payment (in production, this would use actual wallet)
      const paymentPayload = this.createMockPayment(paymentRequired, args.paymentToken);

      // Retry with payment
      response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'X-PAYMENT-SIGNATURE': Buffer.from(JSON.stringify(paymentPayload)).toString('base64'),
        },
        body: method === 'POST' ? JSON.stringify(args) : undefined,
      });
    }

    if (!response.ok) {
      throw new Error(`Service call failed: ${response.statusText}`);
    }

    const result = await response.json();

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            status: 'success',
            service: serviceName,
            paymentToken: args.paymentToken || 'STX',
            result: result
          }, null, 2),
        },
      ],
    };
  }

  async getMarketplaceStats() {
    const response = await fetch(`${this.bazaarUrl}/api/marketplace/stats`);
    const data = await response.json();

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(data, null, 2),
        },
      ],
    };
  }

  createMockPayment(paymentRequired, preferredToken = 'STX') {
    // Find the payment requirement for preferred token
    const requirement = paymentRequired.accepts.find(
      r => r.extra?.token === preferredToken
    ) || paymentRequired.accepts[0];

    // Create mock payment payload
    return {
      x402Version: 2,
      resource: paymentRequired.resource,
      accepted: requirement,
      payload: {
        from: 'ST1MOCKADDRESS', // Mock address
        signature: 'mock-signature-' + Math.random().toString(36).substring(7),
        timestamp: Math.floor(Date.now() / 1000),
        nonce: requirement.extra.nonce
      }
    };
  }

  async run() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error('Agent Bazaar MCP server running on stdio');
  }
}

// Start server
const server = new AgentBazaarMCPServer();
server.run().catch(console.error);
