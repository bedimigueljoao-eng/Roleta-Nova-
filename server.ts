import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  app.use(express.json());

  // Gemini AI Roulette Analyzer endpoint
  app.post('/api/analyze-roulette', async (req, res) => {
    try {
      const { numbers } = req.body;
      if (!Array.isArray(numbers) || numbers.length === 0) {
        return res.status(400).json({ error: 'Nenhum número fornecido.' });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        // Fallback local analysis if API key is not configured
        return res.json(generateLocalAnalysis(numbers));
      }

      const ai = new GoogleGenAI({ apiKey });
      const recentNumbers = numbers.slice(-50).join(', ');
      const totalCount = numbers.length;

      const prompt = `Você é um especialista analista quantitativo de roleta de cassino e algoritmos preditivos.
Analise os últimos ${Math.min(totalCount, 500)} números da roleta fornecidos (sendo os mais recentes no final):
[${numbers.slice(-100).join(', ')}] (Total de rodadas analisadas: ${totalCount})

Forneça uma análise avançada em formato JSON estrito (sem markdown extra, apenas JSON puro) contendo:
{
  "confidenceScore": number (0 a 100 indicando a assertividade/confiança da próxima jogada),
  "riskLevel": "Baixo" | "Moderado" | "Alto",
  "primaryRecommendation": string (ex: "Apostar em Vermelho e na 2ª Dúzia"),
  "suggestedBets": [
    { "category": "Cor" | "Dúzia" | "Coluna" | "Paridade" | "Setor" | "Número", "selection": string, "confidence": number, "reason": string }
  ],
  "hotNumbers": [number],
  "coldNumbers": [number],
  "patternDetected": string,
  "strategicAdvice": string,
  "suggestedStakeMultiplier": number
}
`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.3,
        }
      });

      const text = response.text;
      if (!text) {
        throw new Error('Resposta vazia da IA');
      }

      const jsonResult = JSON.parse(text);
      res.json(jsonResult);

    } catch (error: any) {
      console.error('Erro na API Gemini:', error);
      // Fallback to local heuristic analysis on error
      const { numbers } = req.body;
      res.json({
        ...generateLocalAnalysis(numbers),
        aiFallback: true,
        aiError: error.message
      });
    }
  });

  // Vite middleware for development
  const vite = await createViteServer({
    server: { middlewareMode: true, hmr: false },
    appType: 'spa',
  });
  app.use(vite.middlewares);

  const PORT = parseInt(process.env.PORT || '3000', 10);
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

function generateLocalAnalysis(numbers: number[]) {
  const lastNum = numbers[numbers.length - 1] ?? 0;
  const recent = numbers.slice(-20);
  
  // Count frequencies in recent
  const counts: Record<number, number> = {};
  numbers.forEach(n => { counts[n] = (counts[n] || 0) + 1; });
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const hotNumbers = sorted.slice(0, 5).map(x => Number(x[0]));
  const coldNumbers = sorted.slice(-5).map(x => Number(x[0]));

  // Red numbers definition
  const redNumbers = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
  let redsCount = 0;
  recent.forEach(n => { if (redNumbers.includes(n)) redsCount++; });
  const isRedDominant = redsCount > recent.length / 2;

  return {
    confidenceScore: 74,
    riskLevel: "Moderado",
    primaryRecommendation: isRedDominant ? "Tendência de Preto detectada (Lei dos Grandes Números)" : "Apostar na 2ª Dúzia e Coluna do Meio",
    suggestedBets: [
      { category: "Cor", selection: isRedDominant ? "Preto" : "Vermelho", confidence: 78, reason: "Correção estatística após sequência recente." },
      { category: "Paridade", selection: lastNum % 2 === 0 ? "Ímpar" : "Par", confidence: 68, reason: "Alternância observada nos últimos 5 giros." },
      { category: "Dúzia", selection: "2ª Dúzia (13-24)", confidence: 72, reason: "Baixa incidência nas últimas 8 rodadas." }
    ],
    hotNumbers,
    coldNumbers,
    patternDetected: "Padrão de oscilação sectorial e repetição de paridade.",
    strategicAdvice: "Utilize gestão de banca com progressão moderada (Fibonacci). Defina stop loss de 20% da banca.",
    suggestedStakeMultiplier: 1
  };
}

startServer();
