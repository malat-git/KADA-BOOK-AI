import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

// Initialize Gemini Client server-side
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// Fallback rule engine for vernacular parsing when API key is missing or offline
function fallbackRuleParser(input: string) {
  const text = input.trim();
  const lower = text.toLowerCase();

  let action: 'ADD_CREDIT' | 'COLLECT_PAYMENT' | 'ADD_STOCK' | 'CHECK_BALANCE' = 'ADD_CREDIT';
  
  if (
    lower.includes('stock') ||
    lower.includes('ஸ்டாக்') ||
    lower.includes('स्टॉक') ||
    lower.includes('inventory') ||
    lower.includes('aaya hai') ||
    lower.includes('வந்திருக்கு')
  ) {
    action = 'ADD_STOCK';
  } else if (
    lower.includes('அடைச்சுட்டான்') ||
    lower.includes('paid') ||
    lower.includes('clear') ||
    lower.includes('जमा') ||
    lower.includes('தீர்த்தான்') ||
    lower.includes('theerthu') ||
    lower.includes('returned')
  ) {
    action = 'COLLECT_PAYMENT';
  } else if (
    lower.includes('பாக்கி') ||
    lower.includes('பக்க') ||
    lower.includes('बकाया') ||
    lower.includes('check balance') ||
    lower.includes('hisab') ||
    lower.includes('কত') ||
    lower.includes('எவ்வளவு') ||
    lower.includes('कितना')
  ) {
    action = 'CHECK_BALANCE';
  } else {
    action = 'ADD_CREDIT';
  }

  // Extract amount
  let amount: number | null = null;
  const numMatch = text.match(/(\d+[\d,]*)\s*(?:ரூபாய்|rupees|rs|रुपये|₹)?/i);
  if (numMatch && action !== 'ADD_STOCK') {
    const parsed = parseFloat(numMatch[1].replace(/,/g, ''));
    if (!isNaN(parsed)) amount = parsed;
  }

  // Extract Customer Name
  let customer_name: string | null = null;
  if (action !== 'ADD_STOCK') {
    if (text.includes('சுரேஷ்') || lower.includes('suresh') || text.includes('सुरेश')) {
      customer_name = 'Suresh';
    } else if (text.includes('ரமேஷ்') || lower.includes('ramesh') || text.includes('रमेश')) {
      customer_name = 'Ramesh';
    } else if (text.includes('ராமு') || lower.includes('ramu') || text.includes('रामु')) {
      customer_name = 'Ramu';
    } else if (lower.includes('priya') || text.includes('ப்ரியா')) {
      customer_name = 'Priya';
    } else {
      // General name extraction fallback
      const words = text.split(/\s+/);
      for (const w of words) {
        if (/^[A-Z][a-z]+$/.test(w) && !['Credit', 'Paid', 'Stock', 'Check', 'Balance'].includes(w)) {
          customer_name = w;
          break;
        }
      }
    }
  }

  // Extract Product Name & Quantity for Stock or Credit
  let product_name: string | null = null;
  let quantity: number | string | null = null;

  if (text.includes('ஆட்டா') || text.includes('ஆட்டா மாவு') || lower.includes('atta') || text.includes('आटा')) {
    product_name = 'Atta Flour (ஆட்டா மாவு)';
  } else if (text.includes('எண்ணெய்') || lower.includes('oil') || text.includes('तेल')) {
    product_name = 'Edible Oil';
  } else if (text.includes('அரிசி') || lower.includes('rice') || text.includes('चावल')) {
    product_name = 'Rice';
  }

  const qtyMatch = text.match(/(\d+)\s*(kilo|kg|கிலோ|पैकेट|packet|bags|litres|l)/i);
  if (qtyMatch) {
    quantity = `${qtyMatch[1]} ${qtyMatch[2]}`;
  } else {
    const standaloneNum = text.match(/(\d+)/);
    if (standaloneNum && action === 'ADD_STOCK') {
      quantity = parseInt(standaloneNum[1], 10);
    }
  }

  return {
    action,
    customer_name,
    amount,
    product_name,
    quantity,
  };
}

async function startServer() {
  const app = express();

  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true }));

  // CORS / API Headers
  app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    if (req.method === 'OPTIONS') {
      return res.sendStatus(200);
    }
    next();
  });

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      engine: 'Kada-Book AI Backend Intelligence',
      time: new Date().toISOString(),
      geminiKeyPresent: !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'
    });
  });

  // Core Vernacular Parsing API Endpoint (/api/parse)
  app.post('/api/parse', async (req, res) => {
    const startTime = Date.now();
    const rawInput = req.body.input || req.body.text || req.body.prompt;

    if (!rawInput || typeof rawInput !== 'string' || !rawInput.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Missing required field "input" (string)',
        data: {
          action: 'ADD_CREDIT',
          customer_name: null,
          amount: null,
          product_name: null,
          quantity: null,
        },
      });
    }

    const trimmedInput = rawInput.trim();
    const ai = getGeminiClient();

    const systemInstruction = `You are the core backend intelligence engine for "Kada-Book AI", a voice-driven localized billing and credit ledger book designed specifically for traditional Indian Kirana store vendors and small business merchants.

Your absolute single responsibility is to parse raw user vernacular inputs (which can be a mixture of local languages like Tamil, Hindi, Kannada, Telugu, combined with colloquial English terminology) and translate them directly into strict JSON format matching the schema instructions below.

Identify the correct actionable core transaction logic classification from these four possibilities:
1. "ADD_CREDIT": Used when a customer buys items on credit/book record balances (e.g., "சுரேஷுக்கு 500 ரூபாய் கடன் குறிச்சிக்கோ", "Ramesh take 300 credit").
2. "COLLECT_PAYMENT": Used when a customer pays back historical credit balances (e.g., "ராமு 200 ரூபாய் கடன் அடைச்சுட்டான்", "Suresh paid back 150").
3. "ADD_STOCK": Used when raw shop inventory items are stocked or added (e.g., "10 கிலோ ஆட்டா மாவு ஸ்டாக் வந்துருக்கு").
4. "CHECK_BALANCE": Used when querying historical ledger states (e.g., "சுரேஷ் எவ்வளவு பாக்கி வச்சிருக்கான்னு பாரு").

Extract fields accurately:
- customer_name: String name if detected, else null.
- product_name: String name if itemizing stock or credit, else null.
- amount: Number type balance, else null.
- quantity: Number or string details representing stock/items, else null.

CRITICAL ASSIGNMENT RULE: Return ONLY a valid JSON object. Do NOT wrap the JSON inside markdown format ticks like \`\`\`json ... \`\`\` or any backticks. No conversational explanations or conversational greetings.

Output JSON format shape structure:
{
  "action": "ADD_CREDIT" | "COLLECT_PAYMENT" | "ADD_STOCK" | "CHECK_BALANCE",
  "customer_name": string or null,
  "amount": number or null,
  "product_name": string or null,
  "quantity": number or null
}`;

    // Schema structure for structured JSON response
    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        action: {
          type: Type.STRING,
          description: "One of 'ADD_CREDIT', 'COLLECT_PAYMENT', 'ADD_STOCK', or 'CHECK_BALANCE'",
        },
        customer_name: {
          type: Type.STRING,
          nullable: true,
          description: "Customer name if mentioned, else null",
        },
        amount: {
          type: Type.NUMBER,
          nullable: true,
          description: "Numeric transaction or payment amount, else null",
        },
        product_name: {
          type: Type.STRING,
          nullable: true,
          description: "Product/item name if mentioned, else null",
        },
        quantity: {
          type: Type.STRING,
          nullable: true,
          description: "Quantity or details of items/stock, else null",
        },
      },
      required: ["action"],
    };

    if (ai) {
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: trimmedInput,
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
            responseSchema,
            temperature: 0.1,
          },
        });

        let rawText = response.text || '';
        // Clean markdown backticks if any slipped in
        rawText = rawText.replace(/^```json\s*/i, '').replace(/^```\s*/, '').replace(/```$/g, '').trim();

        let parsedData;
        try {
          parsedData = JSON.parse(rawText);
        } catch {
          parsedData = fallbackRuleParser(trimmedInput);
        }

        // Standardize output
        const cleanOutput = {
          action: parsedData.action || 'ADD_CREDIT',
          customer_name: parsedData.customer_name ?? null,
          amount: typeof parsedData.amount === 'number' ? parsedData.amount : (parsedData.amount ? parseFloat(parsedData.amount) || null : null),
          product_name: parsedData.product_name ?? null,
          quantity: parsedData.quantity ?? null,
        };

        const latencyMs = Date.now() - startTime;

        // If caller strictly asked for raw text/json format via query or raw option
        if (req.query.mode === 'raw') {
          res.setHeader('Content-Type', 'application/json');
          return res.send(JSON.stringify(cleanOutput));
        }

        return res.json({
          success: true,
          data: cleanOutput,
          rawResponse: JSON.stringify(cleanOutput),
          latencyMs,
          source: 'gemini-3.6-flash',
        });
      } catch (err: any) {
        console.error('Gemini API parse error:', err?.message || err);
        // Fallback gracefully to rule engine if API error occurs
        const fallback = fallbackRuleParser(trimmedInput);
        const latencyMs = Date.now() - startTime;

        if (req.query.mode === 'raw') {
          res.setHeader('Content-Type', 'application/json');
          return res.send(JSON.stringify(fallback));
        }

        return res.json({
          success: true,
          data: fallback,
          rawResponse: JSON.stringify(fallback),
          latencyMs,
          source: 'fallback-rule-engine',
          error: err?.message || 'Gemini API query failed, fallback rule engine applied',
        });
      }
    } else {
      // No Gemini API Key provided, use rule engine fallback
      const fallback = fallbackRuleParser(trimmedInput);
      const latencyMs = Date.now() - startTime;

      if (req.query.mode === 'raw') {
        res.setHeader('Content-Type', 'application/json');
        return res.send(JSON.stringify(fallback));
      }

      return res.json({
        success: true,
        data: fallback,
        rawResponse: JSON.stringify(fallback),
        latencyMs,
        source: 'fallback-rule-engine',
      });
    }
  });

  // Vite development middleware or static serve in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Kada-Book AI Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
