/**
 * x402-Stacks Payment Middleware
 * Implements HTTP 402 Payment Required for Stacks blockchain
 * Supports sBTC, STX, and USDCx settlement
 */

import { 
  makeContractCall,
  broadcastTransaction,
  AnchorMode,
  PostConditionMode,
  standardPrincipalCV,
  uintCV,
  stringAsciiCV
} from '@stacks/transactions';
import { StacksTestnet, StacksMainnet } from '@stacks/network';
import crypto from 'crypto';

export class X402StacksMiddleware {
  constructor(options = {}) {
    this.network = options.network === 'mainnet' 
      ? new StacksMainnet() 
      : new StacksTestnet();
    
    this.contractAddress = options.contractAddress;
    this.contractName = options.contractName || 'service-registry';
    this.facilitatorUrl = options.facilitatorUrl || 'https://api.stacksx402.com';
  }

  /**
   * Middleware function for Express
   */
  middleware(routes) {
    return async (req, res, next) => {
      const routeKey = `${req.method} ${req.path}`;
      const routeConfig = routes[routeKey];

      if (!routeConfig) {
        return next();
      }

      // Check for payment header
      const paymentHeader = req.headers['x-payment-signature'];
      
      if (!paymentHeader) {
        // Return 402 Payment Required
        return this.sendPaymentRequired(res, routeConfig, req);
      }

      // Verify and settle payment
      try {
        const paymentPayload = JSON.parse(
          Buffer.from(paymentHeader, 'base64').toString('utf-8')
        );

        const verification = await this.verifyPayment(
          paymentPayload,
          routeConfig
        );

        if (!verification.valid) {
          return res.status(402).json({
            error: 'Payment verification failed',
            details: verification.error
          });
        }

        // Settlement happens async - continue request
        this.settlePayment(paymentPayload, routeConfig).catch(err => {
          console.error('Settlement error:', err);
        });

        // Attach payment info to request
        req.payment = verification.payment;

        // Continue to route handler
        next();

      } catch (error) {
        console.error('Payment processing error:', error);
        return res.status(402).json({
          error: 'Invalid payment',
          details: error.message
        });
      }
    };
  }

  /**
   * Send 402 Payment Required response
   */
  sendPaymentRequired(res, routeConfig, req) {
    const paymentRequirements = this.createPaymentRequirements(routeConfig, req);
    
    const paymentRequired = {
      x402Version: 2,
      error: 'Payment Required',
      resource: {
        method: req.method,
        path: req.path,
        description: routeConfig.description
      },
      accepts: paymentRequirements
    };

    res.setHeader('X-PAYMENT-REQUIRED', 
      Buffer.from(JSON.stringify(paymentRequired)).toString('base64')
    );
    
    res.status(402).json(paymentRequired);
  }

  /**
   * Create payment requirements for all supported tokens
   */
  createPaymentRequirements(routeConfig, req) {
    const requirements = [];
    const nonce = crypto.randomBytes(16).toString('hex');

    // sBTC payment option
    if (routeConfig.price.sbtc) {
      requirements.push({
        scheme: 'exact',
        network: 'stacks:mainnet', // or stacks:testnet
        asset: 'sBTC',
        amount: this.toAtomicUnits(routeConfig.price.sbtc, 8).toString(),
        payTo: this.contractAddress,
        maxTimeoutSeconds: 300,
        extra: {
          token: 'sBTC',
          serviceId: routeConfig.serviceId,
          nonce: nonce,
          requestId: req.headers['x-request-id'] || crypto.randomUUID()
        }
      });
    }

    // STX payment option
    if (routeConfig.price.stx) {
      requirements.push({
        scheme: 'exact',
        network: 'stacks:mainnet',
        asset: 'STX',
        amount: this.toAtomicUnits(routeConfig.price.stx, 6).toString(),
        payTo: this.contractAddress,
        maxTimeoutSeconds: 300,
        extra: {
          token: 'STX',
          serviceId: routeConfig.serviceId,
          nonce: nonce,
          requestId: req.headers['x-request-id'] || crypto.randomUUID()
        }
      });
    }

    // USDCx payment option
    if (routeConfig.price.usdcx) {
      requirements.push({
        scheme: 'exact',
        network: 'stacks:mainnet',
        asset: 'USDCx',
        amount: this.toAtomicUnits(routeConfig.price.usdcx, 6).toString(),
        payTo: this.contractAddress,
        maxTimeoutSeconds: 300,
        extra: {
          token: 'USDCx',
          serviceId: routeConfig.serviceId,
          nonce: nonce,
          requestId: req.headers['x-request-id'] || crypto.randomUUID()
        }
      });
    }

    return requirements;
  }

  /**
   * Verify payment payload
   */
  async verifyPayment(paymentPayload, routeConfig) {
    try {
      // Verify signature and payment details
      const { accepted, payload, resource } = paymentPayload;

      // Check amount matches
      const expectedAmount = this.toAtomicUnits(
        routeConfig.price[accepted.extra.token.toLowerCase()],
        accepted.asset === 'sBTC' ? 8 : 6
      );

      if (BigInt(accepted.amount) < expectedAmount) {
        return {
          valid: false,
          error: 'Insufficient payment amount'
        };
      }

      // Check timeout
      const now = Date.now() / 1000;
      if (payload.timestamp && (now - payload.timestamp) > accepted.maxTimeoutSeconds) {
        return {
          valid: false,
          error: 'Payment timeout exceeded'
        };
      }

      // Verify signature (simplified - in production use proper crypto verification)
      if (!payload.signature || !payload.from) {
        return {
          valid: false,
          error: 'Missing signature or sender'
        };
      }

      return {
        valid: true,
        payment: {
          from: payload.from,
          amount: accepted.amount,
          token: accepted.extra.token,
          serviceId: accepted.extra.serviceId,
          requestId: accepted.extra.requestId
        }
      };

    } catch (error) {
      return {
        valid: false,
        error: error.message
      };
    }
  }

  /**
   * Settle payment on Stacks blockchain
   */
  async settlePayment(paymentPayload, routeConfig) {
    const { accepted, payload } = paymentPayload;
    const paymentId = crypto.randomUUID();

    // In production, this would call the smart contract's record-payment function
    // For now, we'll log the settlement
    console.log('Settling payment:', {
      paymentId,
      serviceId: accepted.extra.serviceId,
      amount: accepted.amount,
      token: accepted.extra.token,
      from: payload.from,
      to: accepted.payTo
    });

    // TODO: Implement actual on-chain settlement
    // const txOptions = {
    //   contractAddress: this.contractAddress,
    //   contractName: this.contractName,
    //   functionName: 'record-payment',
    //   functionArgs: [
    //     stringAsciiCV(paymentId),
    //     stringAsciiCV(accepted.extra.serviceId),
    //     uintCV(accepted.amount),
    //     stringAsciiCV(accepted.extra.token)
    //   ],
    //   network: this.network,
    //   anchorMode: AnchorMode.Any,
    //   postConditionMode: PostConditionMode.Allow
    // };

    return {
      paymentId,
      settled: true,
      txHash: '0x' + crypto.randomBytes(32).toString('hex') // Mock tx hash
    };
  }

  /**
   * Convert decimal amount to atomic units
   */
  toAtomicUnits(amount, decimals) {
    return BigInt(Math.floor(amount * Math.pow(10, decimals)));
  }

  /**
   * Convert atomic units to decimal
   */
  fromAtomicUnits(atomicUnits, decimals) {
    return Number(atomicUnits) / Math.pow(10, decimals);
  }
}

export default X402StacksMiddleware;
