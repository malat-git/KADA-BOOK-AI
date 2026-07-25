import React, { useState } from 'react';
import { Code2, Terminal, Copy, Check, Play, Send, CheckCircle2, Sparkles, BookOpen } from 'lucide-react';

export const ApiTesterBench: React.FC = () => {
  const [testInput, setTestInput] = useState('சுரேஷுக்கு 500 ரூபாய் கடன் குறிச்சிக்கோ');
  const [rawMode, setRawMode] = useState(true);
  const [apiResponse, setApiResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [copiedCurl, setCopiedCurl] = useState(false);

  const curlCommand = `curl -X POST "${window.location.origin}/api/parse${rawMode ? '?mode=raw' : ''}" \\
  -H "Content-Type: application/json" \\
  -d '{"input": "${testInput.replace(/'/g, "\\'")}"}'`;

  const fetchSnippet = `const res = await fetch('/api/parse${rawMode ? '?mode=raw' : ''}', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ input: '${testInput}' })
});
const data = await res.json();
console.log(data);`;

  const pythonSnippet = `import requests

url = "${window.location.origin}/api/parse${rawMode ? '?mode=raw' : ''}"
payload = {"input": "${testInput}"}
response = requests.post(url, json=payload)
print(response.json())`;

  const runApiTest = async () => {
    setLoading(true);
    setApiResponse(null);
    try {
      const res = await fetch(`/api/parse${rawMode ? '?mode=raw' : ''}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ input: testInput }),
      });
      const data = await res.json();
      setApiResponse(JSON.stringify(data, null, 2));
    } catch (err: any) {
      setApiResponse(JSON.stringify({ error: err.message || 'API request failed' }, null, 2));
    } finally {
      setLoading(false);
    }
  };

  const copyCurl = () => {
    navigator.clipboard.writeText(curlCommand);
    setCopiedCurl(true);
    setTimeout(() => setCopiedCurl(false), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Overview Banner */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 text-white shadow-xl space-y-3">
        <div className="flex items-center space-x-2">
          <Terminal className="w-5 h-5 text-orange-400" />
          <h3 className="text-lg font-bold text-white">
            Backend Intelligence API Endpoint Test Bench (/api/parse)
          </h3>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
          The Kada-Book AI engine exposes a RESTful POST endpoint at <code className="bg-slate-800 text-orange-300 px-1.5 py-0.5 rounded font-mono">/api/parse</code>.
          It parses raw multi-vernacular text or speech transcripts and returns strictly formatted JSON matching the four core transaction classifications.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 pt-2 text-xs">
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-amber-400 font-mono font-bold block">1. ADD_CREDIT</span>
            <span className="text-slate-400 text-[11px]">Customer buys on credit (e.g. Ramesh take 300 credit)</span>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-emerald-400 font-mono font-bold block">2. COLLECT_PAYMENT</span>
            <span className="text-slate-400 text-[11px]">Credit balance cleared/paid (e.g. ರಾமு 200 அடைச்சுட்டான்)</span>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-blue-400 font-mono font-bold block">3. ADD_STOCK</span>
            <span className="text-slate-400 text-[11px]">Inventory stocked (e.g. 10 kg Atta stock came)</span>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-purple-400 font-mono font-bold block">4. CHECK_BALANCE</span>
            <span className="text-slate-400 text-[11px]">Historical ledger balance query (e.g. Suresh kitna baaki)</span>
          </div>
        </div>
      </div>

      {/* Live Interactive Tester */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left: Interactive Input & Parameters */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <h4 className="text-sm font-bold text-slate-900 flex items-center justify-between">
            <span>Send Live Test Payload</span>
            <label className="flex items-center space-x-1.5 text-xs text-slate-600 font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={rawMode}
                onChange={(e) => setRawMode(e.target.checked)}
                className="rounded border-slate-300 text-orange-600 focus:ring-orange-500"
              />
              <span>Raw JSON Mode (?mode=raw)</span>
            </label>
          </h4>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Test Vernacular Input ("input")
            </label>
            <input
              type="text"
              value={testInput}
              onChange={(e) => setTestInput(e.target.value)}
              placeholder='e.g. "சுரேஷுக்கு 500 ரூபாய் கடன் குறிச்சிக்கோ"'
              className="w-full text-sm font-medium p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setTestInput('சுரேஷுக்கு 500 ரூபாய் கடன் குறிச்சிக்கோ')}
              className="px-2.5 py-1 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg"
            >
              Tamil Credit
            </button>
            <button
              onClick={() => setTestInput('ராமு 200 ரூபாய் கடன் அடைச்சுட்டான்')}
              className="px-2.5 py-1 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg"
            >
              Tamil Payment
            </button>
            <button
              onClick={() => setTestInput('20 पैकेट फॉर्च्यून तेल का स्टॉक आया है')}
              className="px-2.5 py-1 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg"
            >
              Hindi Stock
            </button>
            <button
              onClick={() => setTestInput('Ramesh take 300 credit')}
              className="px-2.5 py-1 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg"
            >
              Tanglish
            </button>
          </div>

          <button
            onClick={runApiTest}
            disabled={loading || !testInput.trim()}
            className="w-full py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm rounded-xl shadow flex items-center justify-center gap-2 transition"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Executing API Request...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" />
                <span>Execute POST /api/parse</span>
              </>
            )}
          </button>

          {/* cURL Code Snippet */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span>cURL Command</span>
              <button
                onClick={copyCurl}
                className="text-[11px] text-orange-600 hover:text-orange-700 flex items-center gap-1 font-semibold"
              >
                {copiedCurl ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedCurl ? 'Copied' : 'Copy cURL'}</span>
              </button>
            </div>
            <pre className="p-3 bg-slate-900 text-orange-300 font-mono text-[11px] rounded-xl overflow-x-auto">
              {curlCommand}
            </pre>
          </div>
        </div>

        {/* Right: Response Output */}
        <div className="bg-slate-950 rounded-2xl border border-slate-800 p-5 shadow-sm text-slate-100 space-y-3 flex flex-col justify-between min-h-[380px]">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Code2 className="w-4 h-4 text-emerald-400" />
                API Response Output
              </span>
              <span className="text-[10px] font-mono bg-slate-800 text-slate-300 px-2 py-0.5 rounded">
                HTTP 200 OK
              </span>
            </div>

            <div className="mt-3 font-mono text-xs text-emerald-400 bg-slate-900 p-4 rounded-xl border border-slate-800/80 overflow-x-auto max-h-[280px]">
              {apiResponse ? (
                <pre className="whitespace-pre-wrap">{apiResponse}</pre>
              ) : (
                <div className="text-slate-500 italic text-center py-8">
                  Click "Execute POST /api/parse" above to view live API JSON response.
                </div>
              )}
            </div>
          </div>

          <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-[11px] text-slate-400 space-y-1">
            <span className="font-bold text-slate-200 block">Strict Output Rule Compliance:</span>
            <p>
              Output returns strictly unformatted or raw JSON object containing <code className="text-orange-300">action</code>, <code className="text-orange-300">customer_name</code>, <code className="text-orange-300">amount</code>, <code className="text-orange-300">product_name</code>, and <code className="text-orange-300">quantity</code>.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};
