const heuristics: Array<{ match: (model: string) => boolean; provider: string }> = [
  { match: (model) => model.startsWith('gpt-') || model.startsWith('o1-'), provider: 'openai' },
  { match: (model) => model.includes('claude') || model.includes('sonnet'), provider: 'anthropic' },
  { match: (model) => model.includes('llama'), provider: 'groq' },
  { match: (model) => model.includes('mistral'), provider: 'mistral' },
];

export const resolveModelId = (defaultModel: string): string => {
  const raw = process.env.MODEL?.trim();
  if (!raw) {
    return defaultModel;
  }

  if (raw.includes('/')) {
    return raw;
  }

  const provider =
    process.env.MODEL_PROVIDER?.trim() ||
    heuristics.find((candidate) => candidate.match(raw))?.provider;

  if (provider) {
    return `${provider}/${raw}`;
  }

  console.warn(
    `[Mastra] Provided MODEL "${raw}" is missing a provider segment (expected "provider/model"). ` +
      `Set MODEL_PROVIDER or include the provider directly. Falling back to "${defaultModel}".`,
  );

  return defaultModel;
};

