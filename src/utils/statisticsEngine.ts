// Statistical Bias & Probability Engine for European Roulette

export interface ChiSquareResult {
  statistic: number;
  pValue: number;
  degreesOfFreedom: number;
  isSignificant: boolean;
  interpretation: string;
}

export interface NumberBiasAnalysis {
  number: number;
  observed: number;
  expected: number;
  deviation: number;
  chiSquareContrib: number;
  confidenceInterval: [number, number]; // [lower, upper] frequency %
}

// Approximate Chi-Square p-value or use Wilson-Hilferty / standard approximation
function chiSquarePValue(chiSq: number, df: number): number {
  if (df <= 0) return 1.0;
  // Wilson-Hilferty approximation for Chi-Square p-value
  const z = Math.pow(chiSq / df, 1/3) - (1 - 2 / (9 * df)) / Math.sqrt(2 / (9 * df));
  // Standard normal survival function approximation (complement of CDF)
  return 1 - normalCDF(z);
}

function normalCDF(x: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(x));
  const d = 0.3989423 * Math.exp(-x * x / 2);
  const prob = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return x >= 0 ? 1 - prob : prob;
}

export function performChiSquareTest(numbers: number[]): ChiSquareResult {
  const total = numbers.length;
  if (total < 30) {
    return {
      statistic: 0,
      pValue: 1.0,
      degreesOfFreedom: 36,
      isSignificant: false,
      interpretation: "Amostra insuficiente para teste Qui-Quadrado robusto (mínimo 37+ giros recomendados)."
    };
  }

  const expectedFreq = total / 37;
  const counts: Record<number, number> = {};
  for (let i = 0; i <= 36; i++) counts[i] = 0;
  numbers.forEach(n => {
    if (n >= 0 && n <= 36) counts[n] = (counts[n] || 0) + 1;
  });

  let chiSq = 0;
  for (let i = 0; i <= 36; i++) {
    const obs = counts[i];
    chiSq += Math.pow(obs - expectedFreq, 2) / expectedFreq;
  }

  const df = 36;
  const pVal = chiSquarePValue(chiSq, df);
  const isSig = pVal < 0.05; // 5% significance level

  let interpretation = "";
  if (isSig) {
    interpretation = `Alerta de desvio estatístico detectado (p = ${pVal.toFixed(4)} < 0.05). A distribuição difere do modelo uniforme teórico, indicando possível viés mecânico ou oscilação amostral significativa.`;
  } else {
    interpretation = `Distribuição estatisticamente consistente com o modelo uniforme esperado para roleta justa (p = ${pVal.toFixed(4)} >= 0.05). Nenhum viés significativo detectado.`;
  }

  return {
    statistic: Number(chiSq.toFixed(2)),
    pValue: Number(pVal.toFixed(4)),
    degreesOfFreedom: df,
    isSignificant: isSig,
    interpretation
  };
}

export function calculateNumberBiasDetails(numbers: number[]): NumberBiasAnalysis[] {
  const total = numbers.length;
  if (total === 0) {
    return Array.from({ length: 37 }, (_, i) => ({
      number: i,
      observed: 0,
      expected: 0,
      deviation: 0,
      chiSquareContrib: 0,
      confidenceInterval: [0, 0]
    }));
  }

  const expectedCount = total / 37;
  const counts: Record<number, number> = {};
  for (let i = 0; i <= 36; i++) counts[i] = 0;
  numbers.forEach(n => {
    if (n >= 0 && n <= 36) counts[n] = (counts[n] || 0) + 1;
  });

  return Array.from({ length: 37 }, (_, i) => {
    const obs = counts[i];
    const deviation = obs - expectedCount;
    const chiSquareContrib = expectedCount > 0 ? Math.pow(deviation, 2) / expectedCount : 0;
    
    // Wilson score interval approximation for proportion p = obs/total
    const p = obs / (total || 1);
    const z = 1.96; // 95% confidence
    const denominator = 1 + (z * z) / total;
    const center = (p + (z * z) / (2 * total)) / denominator;
    const margin = (z * Math.sqrt((p * (1 - p) + (z * z) / (4 * total)) / total)) / denominator;

    return {
      number: i,
      observed: obs,
      expected: Number(expectedCount.toFixed(2)),
      deviation: Number(deviation.toFixed(2)),
      chiSquareContrib: Number(chiSquareContrib.toFixed(2)),
      confidenceInterval: [
        Math.max(0, Number(((center - margin) * 100).toFixed(2))),
        Math.min(100, Number(((center + margin) * 100).toFixed(2)))
      ]
    };
  });
}

// Runs Test for independence / randomness
export function performRunsTest(numbers: number[]): { runs: number; zScore: number; pValue: number; isRandom: boolean } {
  const binary = numbers.map(n => n === 0 ? null : (n % 2 === 0 ? 'P' : 'I')).filter(x => x !== null) as string[];
  if (binary.length < 10) return { runs: 0, zScore: 0, pValue: 1, isRandom: true };

  let n1 = 0, n2 = 0;
  binary.forEach(b => { if (b === 'P') n1++; else n2++; });

  if (n1 === 0 || n2 === 0) return { runs: 0, zScore: 0, pValue: 1, isRandom: true };

  let runs = 1;
  for (let i = 1; i < binary.length; i++) {
    if (binary[i] !== binary[i - 1]) runs++;
  }

  const expectedRuns = ((2 * n1 * n2) / (n1 + n2)) + 1;
  const variance = (2 * n1 * n2 * (2 * n1 * n2 - n1 - n2)) / (Math.pow(n1 + n2, 2) * (n1 + n2 - 1));
  const stdDev = Math.sqrt(Math.max(0.0001, variance));
  const z = (runs - expectedRuns) / stdDev;
  const pVal = 2 * (1 - normalCDF(Math.abs(z)));

  return {
    runs,
    zScore: Number(z.toFixed(2)),
    pValue: Number(pVal.toFixed(4)),
    isRandom: pVal >= 0.05
  };
}

// Bayesian probability estimation (Beta-Binomial / Dirichlet)
export function calculateBayesianEstimates(numbers: number[]) {
  const total = numbers.length;
  // Uniform prior (Dirichlet alpha = 1 for each of 37 outcomes)
  const priorAlpha = 1;
  const results: Array<{ number: number; baseline: number; observedPct: number; bayesianEst: number }> = [];

  const counts: Record<number, number> = {};
  for (let i = 0; i <= 36; i++) counts[i] = 0;
  numbers.forEach(n => { if (n >= 0 && n <= 36) counts[n] = (counts[n] || 0) + 1; });

  const totalWithPrior = total + 37 * priorAlpha;

  for (let i = 0; i <= 36; i++) {
    const obs = counts[i];
    const baseline = Number((100 / 37).toFixed(2));
    const observedPct = total > 0 ? Number(((obs / total) * 100).toFixed(2)) : 0;
    const bayesianEst = Number((((obs + priorAlpha) / totalWithPrior) * 100).toFixed(2));

    results.push({ number: i, baseline, observedPct, bayesianEst });
  }

  return results;
}

// Markov transition probabilities (conditional probability of next number given previous)
export function calculateMarkovTransitions(numbers: number[]): Record<string, Record<string, number>> {
  // Group by dozens or colors for clean matrix
  const transitions: Record<string, Record<string, number>> = {
    'Vermelho': { 'Vermelho': 0, 'Preto': 0, 'Zero': 0 },
    'Preto': { 'Vermelho': 0, 'Preto': 0, 'Zero': 0 },
    'Zero': { 'Vermelho': 0, 'Preto': 0, 'Zero': 0 }
  };

  const RED_NUMS = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
  const getColorName = (n: number) => n === 0 ? 'Zero' : RED_NUMS.includes(n) ? 'Vermelho' : 'Preto';

  for (let i = 0; i < numbers.length - 1; i++) {
    const curr = getColorName(numbers[i]);
    const next = getColorName(numbers[i + 1]);
    if (transitions[curr] && transitions[curr][next] !== undefined) {
      transitions[curr][next]++;
    }
  }

  return transitions;
}
