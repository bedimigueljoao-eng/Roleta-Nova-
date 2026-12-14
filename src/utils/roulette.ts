// European Roulette Definitions

export const RED_NUMBERS = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
export const BLACK_NUMBERS = [2, 4, 6, 8, 10, 11, 13, 15, 17, 20, 22, 24, 26, 28, 29, 31, 33, 35];

// Wheel order clockwise
export const WHEEL_ORDER = [
  0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26
];

export const VOISINS_DE_ZERO = [22, 18, 29, 7, 28, 12, 35, 3, 26, 0, 32, 15, 19, 4, 21, 2, 25, 17, 34]; // plus 4/7 split etc, standard Voisins numbers
export const TIERS_DU_CYLINDRE = [27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33];
export const ORPHELINS = [1, 20, 14, 31, 9, 17, 34, 6];

export function getNumberColor(n: number): 'red' | 'black' | 'green' {
  if (n === 0) return 'green';
  if (RED_NUMBERS.includes(n)) return 'red';
  return 'black';
}

export function getDozen(n: number): string {
  if (n === 0) return 'Zero';
  if (n <= 12) return '1ª Dúzia (1-12)';
  if (n <= 24) return '2ª Dúzia (13-24)';
  return '3ª Dúzia (25-36)';
}

export function getColumn(n: number): string {
  if (n === 0) return 'Zero';
  if (n % 3 === 1) return '1ª Coluna';
  if (n % 3 === 2) return '2ª Coluna';
  return '3ª Coluna';
}

export function getParity(n: number): string {
  if (n === 0) return 'Zero';
  return n % 2 === 0 ? 'Par' : 'Ímpar';
}

export function getSector(n: number): string {
  if (VOISINS_DE_ZERO.includes(n)) return 'Voisins du Zéro';
  if (TIERS_DU_CYLINDRE.includes(n)) return 'Tiers du Cylindre';
  if (ORPHELINS.includes(n)) return 'Orphelins';
  return 'Zero';
}

export function calculateLocalStats(numbers: number[]) {
  const total = numbers.length;
  if (total === 0) {
    return {
      redCount: 0,
      blackCount: 0,
      greenCount: 0,
      redPct: 0,
      blackPct: 0,
      evenCount: 0,
      oddCount: 0,
      hotNumbers: [],
      coldNumbers: [],
      maxRedStreak: 0,
      maxBlackStreak: 0,
      currentStreak: { type: 'none', count: 0 }
    };
  }

  let redCount = 0;
  let blackCount = 0;
  let greenCount = 0;
  let evenCount = 0;
  let oddCount = 0;

  const counts: Record<number, number> = {};
  numbers.forEach(n => {
    counts[n] = (counts[n] || 0) + 1;
    const col = getNumberColor(n);
    if (col === 'red') redCount++;
    else if (col === 'black') blackCount++;
    else greenCount++;

    if (n !== 0) {
      if (n % 2 === 0) evenCount++;
      else oddCount++;
    }
  });

  const sortedNums = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const hotNumbers = sortedNums.slice(0, 5).map(x => Number(x[0]));
  // All 0-36 numbers not in sortedNums or bottom
  const allNums = Array.from({ length: 37 }, (_, i) => i);
  const coldNumbers = allNums.filter(n => !hotNumbers.includes(n)).slice(0, 5);

  // Streaks
  let currentStreakType = '';
  let currentStreakCount = 0;
  let maxRedStreak = 0;
  let maxBlackStreak = 0;
  let tempRed = 0;
  let tempBlack = 0;

  numbers.forEach(n => {
    const col = getNumberColor(n);
    if (col === 'red') {
      tempRed++;
      tempBlack = 0;
      if (tempRed > maxRedStreak) maxRedStreak = tempRed;
    } else if (col === 'black') {
      tempBlack++;
      tempRed = 0;
      if (tempBlack > maxBlackStreak) maxBlackStreak = tempBlack;
    } else {
      tempRed = 0;
      tempBlack = 0;
    }
  });

  const lastCol = getNumberColor(numbers[numbers.length - 1]);
  if (lastCol === 'red' || lastCol === 'black') {
    currentStreakType = lastCol;
    let count = 0;
    for (let i = numbers.length - 1; i >= 0; i--) {
      if (getNumberColor(numbers[i]) === lastCol) count++;
      else break;
    }
    currentStreakCount = count;
  }

  return {
    redCount,
    blackCount,
    greenCount,
    redPct: Number(((redCount / total) * 100).toFixed(1)),
    blackPct: Number(((blackCount / total) * 100).toFixed(1)),
    evenCount,
    oddCount,
    hotNumbers,
    coldNumbers,
    maxRedStreak,
    maxBlackStreak,
    currentStreak: { type: currentStreakType, count: currentStreakCount }
  };
}

// Fibonacci sequence for staking
const FIBONACCI_SEQ = [1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144];

export function calculateNextStake(
  strategy: string,
  baseUnit: number,
  stepIndex: number,
  lastResult?: 'win' | 'loss'
): { nextStake: number; nextStep: number } {
  if (stepIndex < 0) stepIndex = 0;

  switch (strategy) {
    case 'martingale': {
      if (lastResult === 'win') return { nextStake: baseUnit, nextStep: 0 };
      if (lastResult === 'loss') {
        const mult = Math.pow(2, stepIndex);
        return { nextStake: baseUnit * mult, nextStep: stepIndex + 1 };
      }
      return { nextStake: baseUnit, nextStep: 0 };
    }
    case 'fibonacci': {
      if (lastResult === 'win') {
        // Step back 2 steps or reset to 0
        const newStep = Math.max(0, stepIndex - 2);
        return { nextStake: baseUnit * (FIBONACCI_SEQ[newStep] || 1), nextStep: newStep };
      }
      if (lastResult === 'loss') {
        const newStep = Math.min(FIBONACCI_SEQ.length - 1, stepIndex + 1);
        return { nextStake: baseUnit * (FIBONACCI_SEQ[newStep] || 1), nextStep: newStep };
      }
      return { nextStake: baseUnit, nextStep: 0 };
    }
    case 'dalembert': {
      let currentMult = stepIndex <= 0 ? 1 : stepIndex;
      if (lastResult === 'win') currentMult = Math.max(1, currentMult - 1);
      if (lastResult === 'loss') currentMult = currentMult + 1;
      return { nextStake: baseUnit * currentMult, nextStep: currentMult };
    }
    case 'oscars_grind': {
      let currentMult = stepIndex <= 0 ? 1 : stepIndex;
      if (lastResult === 'win') currentMult = currentMult + 1; // Increase by 1 unit after win until profit
      return { nextStake: baseUnit * currentMult, nextStep: currentMult };
    }
    case 'fixed':
    default:
      return { nextStake: baseUnit, nextStep: 0 };
  }
}
