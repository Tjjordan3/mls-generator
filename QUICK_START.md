# Quick Start Guide - MLS Listing Generator

## 🚀 Getting Started

### 1. Open the App
Visit: **http://localhost:3000**

You'll see two tabs under "House Details":
- **📝 Paste Details** (default) - Paste bullet points or listing text
- **🔗 From MLS URL** (NEW!) - Paste a Zillow/Realtor.com/MLS link to auto-extract details

## ⚡ FREE Cloud LLM Setup (Recommended!)

### Option A: Use **Groq** (FASTEST & FREE!)
1. Go to https://console.groq.com and create a free account
2. Get your free API key
3. Open the app, click **⚙️ Settings**
4. Select **"Groq (Fast & Free!)"** from the dropdown
5. Paste your API key
6. Click **"Test Connection"** then **"Save Settings"**
7. Start generating!

**Why Groq?** 
- ⚡ Fastest LLM API available
- 🆓 Completely FREE
- 🚀 Unlimited usage on free tier
- Perfect for real estate descriptions

### Option B: Use **OpenAI** (Free trial available)
1. Go to https://platform.openai.com/api-keys
2. Sign up and get $5 free credit
3. Create an API key
4. Settings → Select **"OpenAI (GPT-3.5/GPT-4)"** → Paste key

### Option C: Use **Local Ollama** (No API key!)
1. Download: https://ollama.ai
2. Run: `ollama serve`
3. In another terminal: `ollama pull llama2`
4. Settings → Select **"Ollama (Local/Free)"** → Save

## 📝 How to Use

### Method 1: Paste Details Tab
1. Click **📝 Paste Details** tab
2. Paste your bullet points or listing info
3. (Optional) Add your writing style
4. Click **"Generate MLS Description"**
5. Copy the result!

### Method 2: From MLS URL Tab (NEW!)
1. Click **🔗 From MLS URL** tab
2. Paste a Zillow link (e.g., `https://www.zillow.com/homedetails/...`)
3. Click **"Fetch & Extract Details"**
4. App auto-fills the details
5. (Optional) Add your writing style
6. Click **"Generate MLS Description"**
7. Copy the result!

## 🎨 Example URLs That Work
- ✅ Zillow: `https://www.zillow.com/homedetails/123-Main-St_City-State_12345/...`
- ✅ Realtor.com: `https://www.realtor.com/realestate/123-main-st_city_state_12345`
- ✅ Local MLS sites
- ✅ Most real estate listing websites

## ⚙️ Settings Panel (⚙️ button)

### Available LLM Providers:
1. **OpenAI** - Most reliable, paid (but free trial)
2. **Claude** - Advanced reasoning, paid
3. **Groq** - ⭐ **RECOMMENDED** - Fast & free!
4. **Ollama** - Local, no API key needed
5. **Custom API** - Any OpenAI-compatible endpoint

### Test Your Connection
Always click **"Test Connection"** before generating to verify your API key works!

## 💡 Tips

- **For best results**: Include details like bedrooms, bathrooms, square footage, features, and location amenities
- **Writing style**: Examples: "Luxury-focused", "Family-friendly, warm tone", "Technical specs emphasized"
- **MLS links**: Works with most major listing sites
- **Copy button**: One-click copy to clipboard for easy pasting into MLS systems

---

**Questions?** Check the README.md file in the project directory.
