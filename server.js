require('dotenv').config();
const express = require('express');
const path = require('path');
const axios = require('axios');
const cheerio = require('cheerio');
const helmet = require('helmet');
const LLMAdapter = require('./llmAdapter');

const app = express();

// Security headers
app.use(helmet({
  contentSecurityPolicy: false, // Disabled to allow inline styles/scripts used by the app
  crossOriginEmbedderPolicy: false
}));
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Initialize default LLM adapter from .env
let defaultLLM;
try {
  defaultLLM = LLMAdapter.create();
  console.log(`✓ Default LLM Provider initialized: ${process.env.LLM_PROVIDER || 'openai'}`);
} catch (error) {
  console.error('✗ Failed to initialize default LLM:', error.message);
}

// API endpoint: Scrape MLS listing
app.post('/api/scrape-mls', async (req, res) => {
  try {
    const { url } = req.body;
    
    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    // Validate URL format
    try {
      new URL(url);
    } catch {
      return res.status(400).json({ error: 'Invalid URL format. Please enter a valid URL.' });
    }

    // Fetch the page
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      timeout: 10000
    });
    
    const $ = cheerio.load(response.data);
    let details = '';
    
    // Extract text content, removing scripts and styles
    $('script, style').remove();
    
    // Try common MLS data patterns
    const commonSelectors = [
      '[data-testid*="listing"]',
      '[class*="listing"]',
      '[class*="details"]',
      '[class*="property"]',
      'main',
      '[role="main"]',
      '.property-details',
      '.listing-details'
    ];
    
    let content = '';
    for (const selector of commonSelectors) {
      const element = $(selector).first();
      if (element.length > 0) {
        content = element.text();
        if (content.length > 200) break;
      }
    }
    
    // If no specific element found, use body
    if (content.length < 200) {
      content = $('body').text();
    }
    
    // Clean up the text
    details = content
      .replace(/\s+/g, ' ')
      .replace(/[^\w\s,.\-()&]/g, ' ')
      .trim()
      .substring(0, 2000);
    
    if (!details || details.length < 50) {
      return res.status(400).json({ 
        error: 'Could not extract meaningful listing details from this URL. Try pasting the details manually instead.' 
      });
    }
    
    res.json({ success: true, details });
  } catch (error) {
    console.error('Scrape error:', error.message);
    
    if (error.code === 'ENOTFOUND') {
      return res.status(400).json({ error: 'URL not found. Please check the URL and try again.' });
    }
    if (error.code === 'ECONNREFUSED') {
      return res.status(400).json({ error: 'Connection refused. The website may not allow automated access.' });
    }
    if (error.message.includes('timeout')) {
      return res.status(400).json({ error: 'Request timed out. The website took too long to respond.' });
    }
    
    res.status(400).json({ error: 'Failed to fetch listing: ' + error.message });
  }
});

// API endpoint: Test LLM connection
app.post('/api/test-llm', async (req, res) => {
  try {
    const { llmProvider, openaiKey, openaiModel, claudeKey, claudeModel, groqKey, groqModel, ollamaUrl, ollamaModel, genericUrl, genericKey, genericModel } = req.body;
    
    let testLLM;
    
    if (llmProvider === 'openai') {
      testLLM = new LLMAdapter('openai', { 
        apiKey: openaiKey, 
        model: openaiModel || 'gpt-3.5-turbo'
      });
    } else if (llmProvider === 'claude') {
      testLLM = new LLMAdapter('claude', { 
        apiKey: claudeKey, 
        model: claudeModel || 'claude-3-sonnet-20240229'
      });
    } else if (llmProvider === 'groq') {
      testLLM = new LLMAdapter('groq', { 
        apiKey: groqKey, 
        model: groqModel || 'mixtral-8x7b-32768'
      });
    } else if (llmProvider === 'ollama') {
      testLLM = new LLMAdapter('ollama', { 
        url: ollamaUrl, 
        model: ollamaModel || 'llama2'
      });
    } else if (llmProvider === 'generic') {
      testLLM = new LLMAdapter('generic', { 
        url: genericUrl, 
        apiKey: genericKey, 
        model: genericModel || 'gpt-3.5-turbo'
      });
    }
    
    // Test with a simple prompt
    await testLLM.generate('Say "OK" in one word.');
    
    res.json({ success: true, message: 'Connection successful!' });
  } catch (error) {
    console.error('Test error:', error.message);
    res.status(400).json({ error: error.message });
  }
});

// API endpoint: Generate MLS description
app.post('/api/generate', async (req, res) => {
  try {
    const { houseData, stylePreferences, settings } = req.body;

    if (!houseData || houseData.trim().length === 0) {
      return res.status(400).json({ error: 'House data is required' });
    }

    let llm = defaultLLM;

    // Use settings from client if provided
    if (settings && settings.llmProvider) {
      try {
        llm = new LLMAdapter(settings.llmProvider, {
          apiKey: settings[`${settings.llmProvider}Key`] || settings.openaiKey,
          key: settings[`${settings.llmProvider}Key`],
          model: settings[`${settings.llmProvider}Model`],
          url: settings[`${settings.llmProvider}Url`],
          ollamaUrl: settings.ollamaUrl,
          ollamaModel: settings.ollamaModel,
          genericUrl: settings.genericUrl,
          genericKey: settings.genericKey,
          genericModel: settings.genericModel
        });
      } catch (error) {
        console.error('Settings config error:', error.message);
        // Fall back to default if settings parsing fails
      }
    }

    if (!llm) {
      return res.status(500).json({ error: 'LLM not configured. Check settings or .env file.' });
    }

    console.log(`Generating MLS description (Provider: ${settings?.llmProvider || 'default'})`);
    const description = await llm.generate(houseData, stylePreferences);

    res.json({ success: true, description });
  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    llmProvider: process.env.LLM_PROVIDER || 'openai',
    model: process.env[`${(process.env.LLM_PROVIDER || 'openai').toUpperCase()}_MODEL`] || 'configured'
  });
});

// Root route serves index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n🏠 MLS Generator running at http://localhost:${PORT}`);
  console.log(`Provider: ${process.env.LLM_PROVIDER || 'openai'}\n`);
});
