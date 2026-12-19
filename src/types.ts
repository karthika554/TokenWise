
export type Provider =
  | 'OpenAI'
  | 'Anthropic'
  | 'Google Gemini'
  | 'Mistral'
  | 'DeepSeek'
  | 'Groq';

export type Task =
  | 'Chat'
  | 'Classification / Extraction'
  | 'Summarisation'
  | 'Code Generation'
  | 'RAG / Q&A'
  | 'Agentic / Multi-step';

export type Quality =
  | 'Must stay frontier'
  | 'Good enough'
  | 'Cheapest that works';

export interface Model {
  id: string;
  name: string;
  provider: Provider;
  tier: 1 | 2 | 3;
  input: number;
  output: number;
  cachedInput?: number;
  batchDiscount?: number;
  source: string;
}

export interface Workload {
  id: string;
  provider: Provider;
  modelId: string;
  monthlyRequests: number;
  inputTokens: number;
  outputTokens: number;
  task: Task;
  quality: Quality;
  repeatedInputShare: number;
  batchShare: number;
}

export interface Lever {
  name: string;
  savings: number;
  detail: string;
}

export interface LineResult {
  workload: Workload;
  currentCost: number;
  optimizedCost: number;
  recommended: Model;
  options: Model[];
  levers: Lever[];
}

export interface Analysis {
  currentSpend: number;
  optimizedSpend: number;
  annualSavings: number;
  monthlySavings: number;
  savingsPercent: number;
  lines: LineResult[];
  levers: Lever[];
}
