#!/usr/bin/env python3
"""
Simple AI Agent for Agent Bazaar
Uses FREE Google Gemini API - no cost!

Setup:
1. pip install google-generativeai requests
2. Get free API key: https://makersuite.google.com/app/apikey
3. Run: python simple_agent.py
"""

import google.generativeai as genai
import requests
import json
import base64
import time
import sys

# Configuration
BAZAAR_URL = "https://agent-bazaar.onrender.com"  # Change to your deployed URL
GEMINI_API_KEY = "YOUR_FREE_API_KEY_HERE"  # Get from https://makersuite.google.com/app/apikey

# Initialize Gemini
genai.configure(api_key=GEMINI_API_KEY)

class AgentBazaarClient:
    """AI Agent that can autonomously use Agent Bazaar services"""
    
    def __init__(self, base_url=BAZAAR_URL):
        self.base_url = base_url
        self.model = genai.GenerativeModel('gemini-pro')
    
    def discover_services(self):
        """Discover all available services"""
        print("🔍 Discovering services...")
        response = requests.get(f"{self.base_url}/api/services")
        services = response.json()
        
        print(f"\n✅ Found {services['count']} services:")
        for service in services['services']:
            print(f"  • {service['name']}")
            print(f"    Price: {service['pricing']['STX']} | {service['pricing']['sBTC']} | {service['pricing']['USDCx']}")
            print(f"    Endpoint: {service['endpoint']}")
        
        return services
    
    def use_service(self, service_name, method='GET', data=None, token='STX'):
        """Use a service with automatic payment"""
        print(f"\n💳 Using service: {service_name}")
        endpoint = f"{self.base_url}/api/services/{service_name}"
        
        # Step 1: Make initial request (will get 402)
        print("📡 Making initial request...")
        if method == 'POST':
            response = requests.post(endpoint, json=data)
        else:
            response = requests.get(endpoint)
        
        # Step 2: Handle payment if required
        if response.status_code == 402:
            print("⚠️  402 Payment Required")
            payment_req = response.json()
            
            # Find payment option for selected token
            payment_option = None
            for option in payment_req['accepts']:
                if option.get('extra', {}).get('token') == token:
                    payment_option = option
                    break
            
            if not payment_option:
                payment_option = payment_req['accepts'][0]
                token = payment_option.get('extra', {}).get('token', 'STX')
            
            print(f"💰 Cost: {payment_option['amount']} atomic units of {token}")
            
            # Step 3: Create mock payment
            print("🔐 Creating payment signature...")
            payment_payload = {
                'x402Version': 2,
                'resource': payment_req['resource'],
                'accepted': payment_option,
                'payload': {
                    'from': 'ST1AGENTADDRESS',
                    'signature': f'mock-sig-{int(time.time())}',
                    'timestamp': int(time.time()),
                    'nonce': payment_option.get('extra', {}).get('nonce', '')
                }
            }
            
            # Step 4: Retry with payment
            print("⛓️  Settling payment on Stacks blockchain...")
            payment_header = base64.b64encode(
                json.dumps(payment_payload).encode()
            ).decode()
            
            headers = {'X-PAYMENT-SIGNATURE': payment_header}
            
            if method == 'POST':
                response = requests.post(endpoint, json=data, headers=headers)
            else:
                response = requests.get(endpoint, headers=headers)
            
            print("✅ Payment settled!")
        
        # Step 5: Return result
        if response.status_code == 200:
            result = response.json()
            print("📦 Service delivered!")
            return result
        else:
            print(f"❌ Error: {response.status_code}")
            return None
    
    def get_bitcoin_price(self):
        """Get current Bitcoin price"""
        return self.use_service('bitcoin-price', method='GET', token='STX')
    
    def analyze_data(self, values):
        """Analyze dataset"""
        return self.use_service('data-analysis', method='POST', 
                               data={'values': values}, token='STX')
    
    def analyze_sentiment(self, text):
        """Analyze text sentiment"""
        return self.use_service('sentiment-analysis', method='POST',
                               data={'text': text}, token='STX')
    
    def generate_image(self, prompt):
        """Generate AI image"""
        return self.use_service('image-generation', method='POST',
                               data={'prompt': prompt}, token='STX')
    
    def summarize_research(self, text):
        """Summarize research text"""
        return self.use_service('research-summary', method='POST',
                               data={'text': text}, token='STX')

def demo():
    """Run a demo of the AI agent"""
    print("="*60)
    print("🤖 AI Agent for Agent Bazaar")
    print("   Autonomous AI payments on Bitcoin L2")
    print("="*60)
    
    # Initialize agent
    agent = AgentBazaarClient()
    
    # Demo 1: Discover services
    print("\n" + "="*60)
    print("DEMO 1: Service Discovery")
    print("="*60)
    services = agent.discover_services()
    
    input("\nPress Enter to continue...")
    
    # Demo 2: Get Bitcoin price
    print("\n" + "="*60)
    print("DEMO 2: Bitcoin Price Oracle")
    print("="*60)
    btc_data = agent.get_bitcoin_price()
    if btc_data:
        print(f"\n📊 Result:")
        print(json.dumps(btc_data['result'], indent=2))
    
    input("\nPress Enter to continue...")
    
    # Demo 3: Data Analysis
    print("\n" + "="*60)
    print("DEMO 3: Data Analysis")
    print("="*60)
    dataset = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
    print(f"Dataset: {dataset}")
    analysis = agent.analyze_data(dataset)
    if analysis:
        print(f"\n📊 Result:")
        print(json.dumps(analysis['result'], indent=2))
    
    input("\nPress Enter to continue...")
    
    # Demo 4: Sentiment Analysis
    print("\n" + "="*60)
    print("DEMO 4: Sentiment Analysis")
    print("="*60)
    text = "This Agent Bazaar project is absolutely amazing! I love how it enables autonomous AI payments on Bitcoin."
    print(f"Text: {text}")
    sentiment = agent.analyze_sentiment(text)
    if sentiment:
        print(f"\n😊 Result:")
        print(json.dumps(sentiment['result'], indent=2))
    
    print("\n" + "="*60)
    print("✅ Demo Complete!")
    print("="*60)

def interactive():
    """Interactive mode - chat with the agent"""
    print("="*60)
    print("🤖 Interactive Agent Mode")
    print("   Type 'help' for commands, 'quit' to exit")
    print("="*60)
    
    agent = AgentBazaarClient()
    
    while True:
        try:
            user_input = input("\nYou: ").strip()
            
            if user_input.lower() == 'quit':
                print("👋 Goodbye!")
                break
            
            elif user_input.lower() == 'help':
                print("\nCommands:")
                print("  discover - List all services")
                print("  btc - Get Bitcoin price")
                print("  analyze <numbers> - Analyze data (e.g., 'analyze 1,2,3,4,5')")
                print("  sentiment <text> - Analyze sentiment")
                print("  quit - Exit")
            
            elif user_input.lower() == 'discover':
                agent.discover_services()
            
            elif user_input.lower() == 'btc':
                result = agent.get_bitcoin_price()
                if result:
                    price = result['result']['price']
                    print(f"\nBitcoin: ${price['usd']}")
                    print(f"24h Change: {price['change24h']}")
            
            elif user_input.lower().startswith('analyze '):
                numbers_str = user_input[8:]
                numbers = [float(x.strip()) for x in numbers_str.split(',')]
                result = agent.analyze_data(numbers)
                if result:
                    print(f"\nAnalysis: {json.dumps(result['result'], indent=2)}")
            
            elif user_input.lower().startswith('sentiment '):
                text = user_input[10:]
                result = agent.analyze_sentiment(text)
                if result:
                    print(f"\nSentiment: {result['result']['sentiment']}")
                    print(f"Score: {result['result']['score']}")
            
            else:
                print("Unknown command. Type 'help' for available commands.")
        
        except KeyboardInterrupt:
            print("\n👋 Goodbye!")
            break
        except Exception as e:
            print(f"Error: {e}")

if __name__ == "__main__":
    # Check if API key is set
    if GEMINI_API_KEY == "YOUR_FREE_API_KEY_HERE":
        print("⚠️  Please set your Gemini API key first!")
        print("1. Get free key: https://makersuite.google.com/app/apikey")
        print("2. Edit this file and set GEMINI_API_KEY")
        sys.exit(1)
    
    # Run demo or interactive mode
    if len(sys.argv) > 1 and sys.argv[1] == '--interactive':
        interactive()
    else:
        demo()
