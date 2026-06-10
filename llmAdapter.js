const axios = require('axios');

class LLMAdapter {
  constructor(provider, config) {
    this.provider = provider;
    this.config = config;
  }

  static create() {
    const provider = process.env.LLM_PROVIDER || 'openai';
    
    const config = {
      openai: {
        apiKey: process.env.OPENAI_API_KEY,
        model: process.env.OPENAI_MODEL || 'gpt-3.5-turbo'
      },
      claude: {
        apiKey: process.env.CLAUDE_API_KEY,
        model: process.env.CLAUDE_MODEL || 'claude-3-sonnet-20240229'
      },
      groq: {
        apiKey: process.env.GROQ_API_KEY,
        model: process.env.GROQ_MODEL || 'mixtral-8x7b-32768'
      },
      ollama: {
        url: process.env.OLLAMA_URL || 'http://localhost:11434',
        model: process.env.OLLAMA_MODEL || 'llama2'
      },
      generic: {
        url: process.env.GENERIC_API_URL,
        apiKey: process.env.GENERIC_API_KEY,
        model: process.env.GENERIC_MODEL
      }
    };

    const selectedConfig = config[provider];
    if (!selectedConfig) {
      throw new Error(`Unknown LLM provider: ${provider}`);
    }

    return new LLMAdapter(provider, selectedConfig);
  }

  async generate(houseData, stylePreferences) {
    let prompt = `You are a professional real estate agent. Generate a compelling and accurate MLS listing description based on the following house information. The description should be professional, engaging, and highlight the property's best features.`;

    if (stylePreferences && stylePreferences.trim().length > 0) {
      prompt += `\n\nAgent's Writing Style/Tone Preferences:\n${stylePreferences}`;
    }

    prompt += `\n\nHouse Information:\n${houseData}\n\nGenerate a professional MLS listing description (2-3 paragraphs):`;

    try {
      switch (this.provider) {
        case 'openai':
          return await this.callOpenAI(prompt);
        case 'claude':
          return await this.callClaude(prompt);
        case 'groq':
          return await this.callGroq(prompt);
        case 'ollama':
          return await this.callOllama(prompt);
        case 'generic':
          return await this.callGeneric(prompt);
        default:
          throw new Error(`Provider ${this.provider} not implemented`);
      }
    } catch (error) {
      throw new Error(`LLM Error (${this.provider}): ${error.message}`);
    }
  }

  async callOpenAI(prompt) {
    if (!this.config.apiKey) {
      throw new Error('OPENAI_API_KEY not set in .env');
    }

    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: this.config.model,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
        max_tokens: 1000
      },
      {
        headers: {
          'Authorization': `Bearer ${this.config.apiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data.choices[0].message.content;
  }

  async callClaude(prompt) {
    if (!this.config.apiKey) {
      throw new Error('CLAUDE_API_KEY not set in .env');
    }

    const response = await axios.post(
      'https://api.anthropic.com/v1/messages',
      {
        model: this.config.model,
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }]
      },
      {
        headers: {
          'x-api-key': this.config.apiKey,
          'anthropic-version': '2023-06-01',
          'Content-Type': 'application/json'
        }
      }
    );

    // Extract text from content blocks, filtering for text type
    const contentBlocks = response.data.content;
    const textBlock = contentBlocks.find(block => block.type === 'text');
    if (!textBlock || !textBlock.text) {
      throw new Error('Unexpected response format from Claude API');
    }
    return textBlock.text;
  }

  async callGroq(prompt) {
    if (!this.config.apiKey) {
      throw new Error('GROQ_API_KEY not set in .env');
    }

    const response = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: this.config.model,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
        max_tokens: 1000
      },
      {
        headers: {
          'Authorization': `Bearer ${this.config.apiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data.choices[0].message.content;
  }

  async callOllama(prompt) {
    const response = await axios.post(
      `${this.config.url}/api/generate`,
      {
        model: this.config.model,
        prompt: prompt,
        stream: false
      }
    );

    return response.data.response;
  }

  async callGeneric(prompt) {
    if (!this.config.url || !this.config.apiKey) {
      throw new Error('GENERIC_API_URL and GENERIC_API_KEY must be set in .env');
    }

    const response = await axios.post(
      `${this.config.url}/chat/completions`,
      {
        model: this.config.model,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
        max_tokens: 1000
      },
      {
        headers: {
          'Authorization': `Bearer ${this.config.apiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data.choices[0].message.content;
  }
}

module.exports = LLMAdapter;
