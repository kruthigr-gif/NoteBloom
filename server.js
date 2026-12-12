const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '2mb' }));
app.use(express.static(path.join(__dirname)));

function pickProvider(body) {
  const { provider, grokKey, openaiKey } = body;
  const hasGrok = Boolean(grokKey || process.env.GROK_API_KEY);
  const hasOpenAI = Boolean(openaiKey || process.env.OPENAI_API_KEY);

  if (provider === 'grok' && hasGrok) return 'grok';
  if (provider === 'openai' && hasOpenAI) return 'openai';
  if (hasGrok) return 'grok';
  if (hasOpenAI) return 'openai';
  return null;
}

app.post('/api/chat', async (req, res) => {
  const { messages, maxTokens = 1024, temperature = 0.7 } = req.body || {};
  const { openaiKey, grokKey } = req.body || {};

  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'Messages array is required.' });
  }

  const selected = pickProvider(req.body);
  if (!selected) {
    return res.status(400).json({
      error: 'No API key configured. Open Settings and add an OpenAI or Grok API key, then save.',
    });
  }

  const useGrok = selected === 'grok';
  const apiKey = useGrok
    ? (grokKey || process.env.GROK_API_KEY)
    : (openaiKey || process.env.OPENAI_API_KEY);

  const url = useGrok
    ? 'https://api.x.ai/v1/chat/completions'
    : 'https://api.openai.com/v1/chat/completions';

  const model = useGrok
    ? (process.env.GROK_MODEL || 'grok-2-latest')
    : (process.env.OPENAI_MODEL || 'gpt-4o-mini');

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages,
        max_tokens: maxTokens,
        temperature,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const detail = data?.error?.message || data?.error || `Request failed (${response.status})`;
      return res.status(response.status).json({ error: detail });
    }

    const content = data?.choices?.[0]?.message?.content;
    if (!content) {
      return res.status(502).json({ error: 'AI returned an empty response. Please try again.' });
    }

    res.json({ content, provider: selected, model });
  } catch (err) {
    console.error('AI proxy error:', err);
    res.status(500).json({ error: 'Unable to reach the AI service. Check your internet connection.' });
  }
});

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    hasOpenAI: Boolean(process.env.OPENAI_API_KEY),
    hasGrok: Boolean(process.env.GROK_API_KEY),
  });
});

app.listen(PORT, () => {
  console.log(`NoteBloom running at http://localhost:${PORT}`);
  if (!process.env.OPENAI_API_KEY && !process.env.GROK_API_KEY) {
    console.log('Tip: Add API keys in Settings, or set OPENAI_API_KEY / GROK_API_KEY in .env');
  }
});
