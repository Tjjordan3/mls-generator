# 🏠 MLS Listing Generator

A simple web app that transforms house details into professional MLS listing descriptions using LLMs.

## Features

- **Flexible LLM Support**: Works with OpenAI, Anthropic Claude, Ollama, or any OpenAI-compatible API
- **Professional Output**: Generates compelling MLS descriptions from bullet points or raw details
- **MLS URL Scraping**: Paste a link to any MLS website and auto-extract property details
- **Writing Style Preferences**: Maintain your unique voice across listings
- **Easy to Use**: Simple web interface - paste or link, generate, copy
- **Settings UI**: Configure LLM provider and API keys directly in the app
- **Connection Testing**: Verify your LLM configuration before generating
- **Environment-based Configuration**: Switch LLM providers via `.env` file

## Configuration

### Option 1: Settings UI (Recommended)
1. Click the **⚙️ Settings** button in the top-right corner
2. Choose your LLM provider from the dropdown
3. Enter your API key (if required by your provider)
4. Click "Test Connection" to verify
5. Click "Save Settings"

Settings are saved in your browser's local storage and persist across sessions.

### Option 2: Environment Variables (.env file)
Edit the `.env` file in the project root and restart the server. See the **Configuration** section above.

#### Option A: OpenAI (Default)
```env
LLM_PROVIDER=openai
OPENAI_API_KEY=your_api_key_here
OPENAI_MODEL=gpt-3.5-turbo
PORT=3000
```

#### Option B: Anthropic Claude
```env
LLM_PROVIDER=claude
CLAUDE_API_KEY=your_api_key_here
CLAUDE_MODEL=claude-3-sonnet-20240229
PORT=3000
```

#### Option C: Groq (Fast & Free — Recommended!)
```env
LLM_PROVIDER=groq
GROQ_API_KEY=gsk_your_api_key_here
GROQ_MODEL=mixtral-8x7b-32768
PORT=3000
```
Groq offers free, fast inference with no usage limits. Get your API key at https://console.groq.com

#### Option D: Local Ollama (Free, no API key needed)
```env
LLM_PROVIDER=ollama
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=llama2
PORT=3000
```
First, install Ollama: https://ollama.ai

Then run: `ollama pull llama2` (or another model)

Then start Ollama: `ollama serve`

#### Option E: Generic OpenAI-Compatible API
```env
LLM_PROVIDER=generic
GENERIC_API_URL=https://api.your-provider.com/v1
GENERIC_API_KEY=your_api_key_here
GENERIC_MODEL=your-model-name
PORT=3000
```

### 3. Run the Server

```bash
npm start
```

The app will be available at **http://localhost:3000**

## How to Use

### Quick Start (No Configuration Needed)
1. Open the app at **http://localhost:3000**
2. Click the **⚙️ Settings** button in the top-right
3. Enter your LLM API key (or leave default OpenAI settings)
4. Click "Test Connection" to verify your settings work
5. Save your settings
6. Generate MLS descriptions!

### Two Ways to Input Listing Details

#### Option 1: Paste Details Directly
1. Click the **📝 Paste Details** tab
2. Paste bullet points or existing listing text
3. Continue to generate

#### Option 2: Fetch from MLS Website (New!)
1. Click the **🔗 From MLS URL** tab
2. Paste a link to any MLS listing website
3. Click **"Fetch & Extract Details"** - the app will automatically extract the property details
4. Click generate!

### Adding Your Writing Style
1. Fill in the optional **"Your Writing Style"** textarea
2. Describe your preferred tone (e.g., "Luxury-focused, elegant tone")
3. The AI will use your style preferences in the generated description

### Generate & Copy
1. Click **"Generate MLS Description"**
2. Review the professional output on the right
3. Click **"Copy to Clipboard"** to use it anywhere

## Example Input

House Details:
```
• 3 bedroom, 2 bathroom
• 2,000 sq ft
• Built in 1995
• Hardwood floors
• Updated kitchen with stainless steel appliances
• Large backyard with mature trees
• 2-car garage
• Walking distance to schools and shopping
• Recently repainted exterior
• Gas furnace and AC unit
```

Writing Style (Optional):
```
Luxury-focused, elegant and sophisticated, emphasize high-end finishes and premium features
```

## Project Structure

```
mls-generator/
├── server.js              # Express server
├── llmAdapter.js          # LLM integration layer
├── package.json
├── .env.example
├── .gitignore
├── README.md
└── public/
    ├── index.html         # Web interface
    ├── styles.css         # Styling
    └── app.js             # Frontend logic
```

## API Endpoints

### POST /api/scrape-mls (New!)
Scrapes an MLS listing URL and extracts property details

**Request:**
```json
{
  "url": "https://example.com/listings/12345"
}
```

**Response:**
```json
{
  "success": true,
  "details": "3 bedroom, 2 bathroom, 2000 sq ft..."
}
```

### POST /api/generate
Generates an MLS listing description, optionally using the agent's writing style preferences

**Request:**
```json
{
  "houseData": "3 bed, 2 bath, hardwood floors, ...",
  "stylePreferences": "Luxury-focused, elegant tone",
  "settings": {
    "llmProvider": "openai",
    "openaiKey": "sk-...",
    "openaiModel": "gpt-3.5-turbo"
  }
}
```

**Response:**
```json
{
  "success": true,
  "description": "This charming 3-bedroom home..."
}
```

### POST /api/test-llm
Tests the connection to a configured LLM provider

**Request:**
```json
{
  "llmProvider": "openai",
  "openaiKey": "sk-..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Connection successful!"
}
```

### GET /api/health
Check server and LLM configuration status

**Response:**
```json
{
  "status": "ok",
  "llmProvider": "openai",
  "model": "gpt-3.5-turbo"
}
```

## Getting API Keys

### OpenAI
1. Visit https://platform.openai.com/api-keys
2. Create a new API key
3. Add to `.env` as `OPENAI_API_KEY`

### Anthropic Claude
1. Visit https://console.anthropic.com/
2. Create an API key
3. Add to `.env` as `CLAUDE_API_KEY`

### Ollama (Free, local)
No API key needed! Just download from https://ollama.ai and run locally.

## Troubleshooting

### "LLM not configured"
Make sure you have a `.env` file with valid credentials for your chosen provider.

### API Key Errors
- Double-check your API key is correct
- Make sure you're using the right environment variable name
- Verify your account has API access enabled

### Connection Timeouts
- If using Ollama, make sure `ollama serve` is running
- Check that the API URL is correct
- Verify your internet connection

## License

MIT
