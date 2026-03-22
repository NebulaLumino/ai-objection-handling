"use client";

import { useState } from "react";

const OBJECTION_TYPES = [
  "Price / Budget",
  "Timing / Not ready",
  "Competitor already chosen",
  "Need more information",
  "Authority / Need to check with others",
  "No current need",
];

export default function ObjectionHandlingPage() {
  const [form, setForm] = useState({
    objectionType: OBJECTION_TYPES[0],
    productService: "",
    prospectPersona: "",
    competitiveContext: "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const generate = async () => {
    if (!form.productService || !form.prospectPersona) {
      setError("Please fill in all required fields.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-red-400 to-orange-500 bg-clip-text text-transparent mb-2">
            Objection Handling Generator
          </h1>
          <p className="text-gray-400">Generate powerful responses to common sales objections</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 space-y-5">
            <h2 className="text-xl font-semibold text-gray-200">Objection Details</h2>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Objection Type</label>
              <select
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-red-500"
                value={form.objectionType}
                onChange={(e) => setForm({ ...form, objectionType: e.target.value })}
              >
                {OBJECTION_TYPES.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Product / Service *</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500 resize-none"
                rows={3}
                placeholder="e.g., Enterprise CRM with AI-powered forecasting..."
                value={form.productService}
                onChange={(e) => setForm({ ...form, productService: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Prospect Persona *</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500 resize-none"
                rows={3}
                placeholder="e.g., CFO at a manufacturing company, cost-conscious, previous bad experience with software implementations..."
                value={form.prospectPersona}
                onChange={(e) => setForm({ ...form, prospectPersona: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Competitive Context</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500 resize-none"
                rows={2}
                placeholder="e.g., Competing with Salesforce, HubSpot, and a few regional players..."
                value={form.competitiveContext}
                onChange={(e) => setForm({ ...form, competitiveContext: e.target.value })}
              />
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <button
              onClick={generate}
              disabled={loading}
              className="w-full bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all"
            >
              {loading ? "Generating..." : "Generate Responses"}
            </button>
          </div>

          {/* Output */}
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-gray-200 mb-4">Generated Responses</h2>
            {result ? (
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap overflow-auto max-h-[600px]">
                {result}
              </div>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-600">
                <p>Your generated responses will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
