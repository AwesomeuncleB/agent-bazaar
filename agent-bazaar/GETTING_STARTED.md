# 🚀 Complete Getting Started Guide - Agent Bazaar

## Step-by-Step Setup (No Prior Experience Needed!)

This guide will walk you through setting up Agent Bazaar from scratch, even if you've never deployed a web app before.

---

## Prerequisites

Before we start, make sure you have:

1. **A Computer** (Windows, Mac, or Linux)
2. **Internet Connection**
3. **A GitHub Account** (free - sign up at https://github.com)

That's it! We'll install everything else as we go.

---

## Part 1: Local Setup (Test on Your Computer)

### Step 1: Install Node.js

**Why?** Node.js lets us run JavaScript code on our computer (not just in browsers).

**How:**

1. Go to https://nodejs.org
2. Download the **LTS version** (left button - recommended)
3. Run the installer
4. Click "Next" through all the steps
5. Verify installation:
   ```bash
   # Open Terminal (Mac/Linux) or Command Prompt (Windows)
   node --version
   # Should show: v18.x.x or higher
   
   npm --version
   # Should show: 9.x.x or higher
   ```

### Step 2: Download the Project

**Option A: Using Git (Recommended)**

1. Install Git: https://git-scm.com/downloads
2. Open Terminal/Command Prompt
3. Navigate to where you want the project:
   ```bash
   cd Desktop
   ```
4. Clone the repository:
   ```bash
   git clone https://github.com/your-username/agent-bazaar.git
   cd agent-bazaar
   ```

**Option B: Download ZIP**

1. Download the project folder
2. Extract it to your Desktop
3. Open Terminal/Command Prompt
4. Navigate to the folder:
   ```bash
   cd Desktop/agent-bazaar
   ```

### Step 3: Install Dependencies

```bash
# This installs all the code libraries we need
npm install
```

Wait 1-2 minutes while it downloads everything.

### Step 4: Configure Environment

```bash
# Copy the example environment file
cp .env.example .env

# On Windows, use:
copy .env.example .env
```

**Edit .env file:**

Open `.env` in any text editor (Notepad, VS Code, etc.) and set:

```bash
PORT=3000
NODE_ENV=development
STACKS_NETWORK=testnet
CONTRACT_ADDRESS=ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM
```

That's it! Save and close.

### Step 5: Start the Server

```bash
npm run dev
```

You should see:
```
╔═══════════════════════════════════════════════════════════╗
║                    AGENT BAZAAR                           ║
║        AI Agent Marketplace with x402-Stacks              ║
╠═══════════════════════════════════════════════════════════╣
║  Server running on: http://localhost:3000                 ║
...
```

### Step 6: Test It!

1. Open your browser
2. Go to: http://localhost:3000
3. You should see the Agent Bazaar dashboard! 🎉

**Test the API:**

Open a new terminal and test:

```bash
# See all services
curl http://localhost:3000/api/services

# Try a protected endpoint (will return 402 - payment required)
curl http://localhost:3000/api/services/bitcoin-price
```

---

## Part 2: Deploy to the Internet (Free!)

Now let's make it accessible to anyone on the internet.

### Option 1: Render (Easiest - 100% Free)

**Step 1: Create Render Account**

1. Go to https://render.com
2. Sign up with your GitHub account (free)
3. Verify your email

**Step 2: Create Web Service**

1. Click "New +" → "Web Service"
2. Connect your GitHub repository
3. If you don't have it on GitHub yet:
   ```bash
   # In your agent-bazaar folder:
   git init
   git add .
   git commit -m "Initial commit"
   
   # Create a new repo on GitHub, then:
   git remote add origin https://github.com/your-username/agent-bazaar.git
   git push -u origin main
   ```

**Step 3: Configure Deployment**

Fill in these settings:

- **Name:** `agent-bazaar` (or anything you like)
- **Environment:** `Node`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Instance Type:** `Free`

**Step 4: Add Environment Variables**

Click "Advanced" → "Add Environment Variable" and add:

```
PORT = 3000
NODE_ENV = production
STACKS_NETWORK = testnet
CONTRACT_ADDRESS = ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM
```

**Step 5: Deploy!**

Click "Create Web Service"

Wait 3-5 minutes while Render builds and deploys your app.

**Step 6: Get Your URL**

Once deployed, you'll get a URL like:
```
https://agent-bazaar.onrender.com
```

🎉 **Your app is now live on the internet!**

---

### Option 2: Railway (Also Free)

**Step 1: Create Railway Account**

1. Go to https://railway.app
2. Sign in with GitHub
3. No credit card required!

**Step 2: Deploy**

1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. Choose your `agent-bazaar` repository
4. Railway auto-detects it's a Node.js app

**Step 3: Add Environment Variables**

1. Click on your service
2. Go to "Variables" tab
3. Add:
   ```
   STACKS_NETWORK = testnet
   NODE_ENV = production
   ```

**Step 4: Get Your URL**

1. Go to "Settings" tab
2. Click "Generate Domain"
3. You'll get: `https://agent-bazaar-production.up.railway.app`

Done! 🚀

---

### Option 3: Vercel (Great for Frontend)

**Step 1: Install Vercel CLI**

```bash
npm install -g vercel
```

**Step 2: Login**

```bash
vercel login
# Follow the prompts
```

**Step 3: Deploy**

```bash
# In your agent-bazaar folder:
vercel
```

Answer the questions:
- Set up and deploy? **Y**
- Which scope? (your account)
- Link to existing project? **N**
- What's your project name? **agent-bazaar**
- In which directory is your code? **.**

**Step 4: Production Deploy**

```bash
vercel --prod
```

You'll get a URL like: `https://agent-bazaar.vercel.app`

---

## Part 3: Testing Your Deployment

### Test 1: Dashboard

Visit your URL in a browser:
```
https://your-app.onrender.com
```

You should see the Agent Bazaar dashboard with 5 services.

### Test 2: API Endpoints

```bash
# Replace with your actual URL
curl https://your-app.onrender.com/api/services

# Should return JSON with all services
```

### Test 3: Payment Flow

```bash
# This should return 402 Payment Required
curl -X GET https://your-app.onrender.com/api/services/bitcoin-price

# Response should include payment requirements
```

---

## Part 4: Using with AI Agents (Optional)

### Without Claude Code (Easy Alternative)

You can test the payment flow manually:

**Create a simple test script:**

```javascript
// test-agent.js
async function testService() {
  const BASE_URL = 'https://your-app.onrender.com';
  
  // Step 1: Try to access service (will get 402)
  const response1 = await fetch(`${BASE_URL}/api/services/bitcoin-price`);
  const paymentRequired = await response1.json();
  
  console.log('Payment Required:', paymentRequired);
  
  // Step 2: Create mock payment
  const payment = {
    x402Version: 2,
    accepted: paymentRequired.accepts[0],
    payload: {
      from: 'ST1MOCKADDRESS',
      signature: 'mock-sig-' + Math.random(),
      timestamp: Math.floor(Date.now() / 1000)
    }
  };
  
  // Step 3: Retry with payment
  const response2 = await fetch(`${BASE_URL}/api/services/bitcoin-price`, {
    headers: {
      'X-PAYMENT-SIGNATURE': Buffer.from(JSON.stringify(payment)).toString('base64')
    }
  });
  
  const result = await response2.json();
  console.log('Service Result:', result);
}

testService();
```

Run it:
```bash
node test-agent.js
```

### With Postman (GUI Tool)

1. **Download Postman:** https://www.postman.com/downloads/
2. **Create a request:**
   - Method: `GET`
   - URL: `https://your-app.onrender.com/api/services/bitcoin-price`
   - Click "Send"
3. **You'll get 402 response** with payment requirements
4. **Add payment header:**
   - Key: `X-PAYMENT-SIGNATURE`
   - Value: (base64-encoded payment payload)
5. **Send again** - you'll get the actual data!

---

## Part 5: Demo for Hackathon

### Record Your Demo Video

**What to Show (5 minutes):**

1. **Dashboard (30s)**
   - Show your live URL
   - Highlight the 5 services
   - Show pricing in 3 tokens

2. **API Testing (1 min)**
   - Use curl or Postman
   - Show 402 response
   - Show successful payment flow

3. **Code Walkthrough (2 min)**
   - Show x402 middleware
   - Show service implementations
   - Show smart contract

4. **Architecture (1 min)**
   - Explain HTTP 402 flow
   - Explain multi-token support
   - Explain Stacks integration

5. **Vision (30s)**
   - Why this matters
   - Future of agent economy
   - Call to action

**Recording Tools (Free):**

- **Loom:** https://loom.com (5 min free)
- **OBS Studio:** https://obsproject.com (unlimited, open source)
- **QuickTime** (Mac built-in)
- **Xbox Game Bar** (Windows 10+ built-in)

### Upload Your Video

1. Record your demo
2. Upload to YouTube (can be unlisted)
3. Get the link
4. Add to your README

---

## Part 6: Submit to Hackathon

### Pre-Submission Checklist

- [ ] Code pushed to GitHub (public repo)
- [ ] Live demo URL working
- [ ] Demo video recorded and uploaded
- [ ] README updated with live URLs
- [ ] All environment variables set correctly
- [ ] No sensitive data in code

### Submit

1. Go to hackathon submission page
2. Fill in:
   - **GitHub URL:** https://github.com/your-username/agent-bazaar
   - **Live Demo:** https://your-app.onrender.com
   - **Video:** https://youtu.be/your-video-id
3. Submit before deadline!

---

## Troubleshooting

### "npm not found"
- Reinstall Node.js
- Restart your terminal

### "Port already in use"
- Change PORT in .env to 3001 or 3002
- Or kill the process using port 3000

### "Module not found"
- Run `npm install` again
- Delete `node_modules` folder and run `npm install`

### Deployment fails on Render/Railway
- Check build logs for errors
- Verify `package.json` has correct start script
- Ensure all environment variables are set

### Dashboard shows errors
- Check browser console (F12)
- Verify server is running
- Check CORS settings

### Can't access deployed URL
- Wait 5-10 minutes for DNS propagation
- Try incognito/private browsing
- Clear browser cache

---

## Getting Help

### Resources

- **Stacks Discord:** https://discord.gg/stacks
- **Hackathon Skool:** (link from hackathon page)
- **x402 Docs:** https://docs.x402stacks.xyz/

### Common Questions

**Q: Do I need to deploy the smart contract?**
A: For the hackathon demo, the mock contract address works. For production, you'd deploy to Stacks testnet.

**Q: How do I get testnet STX?**
A: Use the Stacks faucet: https://explorer.stacks.co/sandbox/faucet

**Q: Can I modify the services?**
A: Yes! Add your own services in `src/services/example-services.js`

**Q: Is the payment flow real?**
A: The current version uses mock payments for demo. For production, you'd integrate real Stacks wallets.

---

## Next Steps

### After Hackathon

1. **Add More Services**
   - Create templates for developers
   - Build a service submission flow

2. **Integrate Real Payments**
   - Connect to Stacks wallets
   - Implement actual on-chain settlement

3. **Build Community**
   - Get developers to add services
   - Create service marketplace

4. **Scale**
   - Add caching (Redis)
   - Database for payment history
   - Analytics dashboard

---

## Summary

You now have:
- ✅ Working local development environment
- ✅ Live deployed application (free!)
- ✅ Complete understanding of the system
- ✅ Demo-ready setup
- ✅ Hackathon submission ready

**Total Time:** 30-60 minutes  
**Cost:** $0  
**Difficulty:** Beginner-friendly  

---

**🎉 Congratulations! You're ready to win the hackathon!**

Questions? Check the troubleshooting section or reach out in the Stacks community.

Good luck! 🚀
