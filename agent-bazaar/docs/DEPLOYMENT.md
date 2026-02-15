# 🚀 Deployment Guide - Agent Bazaar

## Quick Deploy Options

### Option 1: Railway (Recommended for Demo)

1. **Fork the repository** on GitHub

2. **Sign up for Railway**: https://railway.app

3. **Deploy from GitHub:**
   ```
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your forked repo
   - Railway auto-detects Node.js and deploys
   ```

4. **Set Environment Variables:**
   ```
   PORT=3000
   STACKS_NETWORK=testnet
   CONTRACT_ADDRESS=ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM
   NODE_ENV=production
   ```

5. **Get your URL:**
   ```
   Railway provides: https://agent-bazaar-production.up.railway.app
   ```

### Option 2: Vercel

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel --prod
   ```

3. **Configure in `vercel.json`:**
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "src/index.js",
         "use": "@vercel/node"
       }
     ],
     "routes": [
       {
         "src": "/(.*)",
         "dest": "src/index.js"
       }
     ]
   }
   ```

### Option 3: Render

1. **Create `render.yaml`:**
   ```yaml
   services:
     - type: web
       name: agent-bazaar
       env: node
       buildCommand: npm install
       startCommand: npm start
       envVars:
         - key: STACKS_NETWORK
           value: testnet
         - key: NODE_ENV
           value: production
   ```

2. **Deploy:**
   - Connect GitHub repo
   - Render auto-deploys on push

### Option 4: DigitalOcean App Platform

1. **Connect GitHub repo**
2. **Configure build:**
   ```
   Build Command: npm install
   Run Command: npm start
   ```

3. **Environment variables:**
   - Add STACKS_NETWORK=testnet
   - Add PORT (auto-detected)

## Smart Contract Deployment

### Deploy to Stacks Testnet

1. **Install Clarinet:**
   ```bash
   curl -L https://github.com/hirosystems/clarinet/releases/download/v2.0.0/clarinet-linux-x64.tar.gz | tar xz
   sudo mv clarinet /usr/local/bin/
   ```

2. **Initialize Clarinet project:**
   ```bash
   cd agent-bazaar
   clarinet integrate
   ```

3. **Deploy contract:**
   ```bash
   clarinet deployments generate --testnet
   clarinet deployments apply --testnet
   ```

4. **Get contract address:**
   ```
   Contract deployed to: ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM.service-registry
   ```

### Deploy to Mainnet (Production)

1. **Update deployment plan:**
   ```bash
   clarinet deployments generate --mainnet
   ```

2. **Fund deployment wallet:**
   - Get STX tokens for gas
   - Minimum 1 STX recommended

3. **Deploy:**
   ```bash
   clarinet deployments apply --mainnet
   ```

## DNS & Custom Domain

### Railway
```bash
# Add custom domain in Railway dashboard
# Point CNAME to: your-app.up.railway.app
```

### Vercel
```bash
vercel domains add agent-bazaar.com
```

## Monitoring & Analytics

### Set up Sentry (Error Tracking)

1. **Install:**
   ```bash
   npm install @sentry/node
   ```

2. **Configure in `src/index.js`:**
   ```javascript
   import * as Sentry from "@sentry/node";
   
   Sentry.init({
     dsn: process.env.SENTRY_DSN,
     environment: process.env.NODE_ENV
   });
   ```

### Set up Analytics

1. **Add to `.env`:**
   ```
   ANALYTICS_ID=your-analytics-id
   ```

2. **Track service usage:**
   ```javascript
   // In middleware
   analytics.track('service_called', {
     serviceId: req.payment.serviceId,
     token: req.payment.token,
     amount: req.payment.amount
   });
   ```

## Production Checklist

- [ ] Environment variables configured
- [ ] Smart contract deployed
- [ ] SSL/HTTPS enabled
- [ ] Rate limiting configured
- [ ] Error monitoring (Sentry)
- [ ] Analytics configured
- [ ] Database connected (if using)
- [ ] Backup strategy in place
- [ ] Domain configured
- [ ] README updated with live URLs
- [ ] Demo video recorded
- [ ] GitHub repo public

## Testing Production Deployment

```bash
# Test public endpoints
curl https://your-domain.com/api/services

# Test protected endpoint (should return 402)
curl -X POST https://your-domain.com/api/services/bitcoin-price

# Test with payment (mock)
curl -X POST https://your-domain.com/api/services/bitcoin-price \
  -H "X-PAYMENT-SIGNATURE: base64-encoded-payload"
```

## Troubleshooting

### Port Issues
```bash
# Railway/Vercel auto-detect PORT
# For other platforms, ensure PORT env var is set
```

### Contract Not Found
```bash
# Verify CONTRACT_ADDRESS in .env
# Check Stacks Explorer: https://explorer.stacks.co
```

### CORS Errors
```javascript
// Update CORS config in src/index.js
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*'
}));
```

## Scaling Considerations

### Horizontal Scaling
- Use load balancer (Railway/Vercel handle this)
- Stateless design (no session storage)
- Database connection pooling

### Caching
```javascript
// Add Redis for caching
import Redis from 'ioredis';
const redis = new Redis(process.env.REDIS_URL);

// Cache service list
app.get('/api/services', async (req, res) => {
  const cached = await redis.get('services');
  if (cached) return res.json(JSON.parse(cached));
  
  // Fetch and cache
  const services = getAllServices();
  await redis.setex('services', 300, JSON.stringify(services));
  res.json(services);
});
```

### Database (Optional)
```javascript
// For payment history tracking
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

// Store payment records
await prisma.payment.create({
  data: {
    serviceId: req.payment.serviceId,
    amount: req.payment.amount,
    token: req.payment.token,
    from: req.payment.from,
    timestamp: new Date()
  }
});
```

## CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm test
      
      - name: Deploy to Railway
        run: railway up
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}
```

## Cost Estimates

### Railway (Free Tier)
- $0/month for starter projects
- $5/month for hobby
- 500 hours/month free

### Vercel (Free Tier)
- $0/month for hobby projects
- Unlimited deployments

### Stacks Testnet
- $0 (free testnet STX)

### Stacks Mainnet
- Contract deployment: ~1-2 STX
- Transaction fees: 0.000001 - 0.0001 STX per tx

## Support

For deployment issues:
- Railway: https://help.railway.app
- Vercel: https://vercel.com/support
- Stacks: https://discord.gg/stacks

---

**Next Steps:**
1. Deploy to Railway/Vercel
2. Deploy smart contract to testnet
3. Update README with live URL
4. Record demo video
5. Submit to hackathon!
