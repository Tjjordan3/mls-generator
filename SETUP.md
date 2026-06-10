# Quick Setup Guide

## Step 1: Configure Your LLM Provider

Edit the `.env` file in this directory. You have 4 options:

### Option 1: OpenAI (Recommended for getting started)
1. Get your API key from: https://platform.openai.com/api-keys
2. Add it to `.env`:
   ```
   LLM_PROVIDER=openai
   OPENAI_API_KEY=sk-...your-key-here...
   OPENAI_MODEL=gpt-3.5-turbo
   ```

### Option 2: Anthropic Claude
1. Get your API key from: https://console.anthropic.com/
2. Update `.env`:
   ```
   LLM_PROVIDER=claude
   CLAUDE_API_KEY=sk-ant-...your-key-here...
   CLAUDE_MODEL=claude-3-sonnet-20240229
   ```

### Option 3: Local Ollama (FREE - No API Key!)
1. Download Ollama: https://ollama.ai
2. Install and run: `ollama serve`
3. In another terminal: `ollama pull llama2`
4. Update `.env`:
   ```
   LLM_PROVIDER=ollama
   OLLAMA_URL=http://localhost:11434
   OLLAMA_MODEL=llama2
   ```

### Option 4: Any OpenAI-Compatible API
1. Update `.env`:
   ```
   LLM_PROVIDER=generic
   GENERIC_API_URL=https://your-api-url/v1
   GENERIC_API_KEY=your_key_here
   GENERIC_MODEL=model-name
   ```

## Step 2: Start the Server

```bash
npm start
```

You should see:
```
🏠 MLS Generator running at http://localhost:3000
Provider: openai
```

## Step 3: Open in Browser

Go to: http://localhost:3000

## Step 4: Use It!

1. Paste house details or bullet points in the left box
2. Click "Generate MLS Description"
3. Copy the result to your clipboard

## Example Input

```
• 3 bedroom, 2 bathroom
• 2,000 sq ft
• Built in 1995
• Hardwood floors throughout
• Updated kitchen with new appliances
• Master bedroom with ensuite
• Large backyard with mature oaks
• 2-car garage
• Close to schools and shopping
• Recently renovated bathrooms
• Spacious living room with fireplace
• Quiet residential neighborhood
```

## Tips

- For best results, include details like: bedrooms, bathrooms, square footage, age, features, location amenities
- The AI will create a polished, professional description suitable for MLS listing
- You can generate multiple descriptions by entering different details
- Copy button makes it easy to paste into your MLS system

## Troubleshooting

**"LLM not configured"?**
- Check your `.env` file has the right LLM_PROVIDER and API keys
- Make sure there are no typos in the API key
- For Ollama, verify it's running: `ollama serve`

**Generating is slow?**
- OpenAI/Claude are faster than local models
- Local models (Ollama) are slower but free

**Need help?**
- Check README.md for detailed configuration info
- Verify your API keys are valid on the provider's dashboard
