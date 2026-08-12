// Leitores tipados de variáveis de ambiente — toda config passa por aqui.
export type EnvironmentReader = Pick<NodeJS.ProcessEnv, string>;

export function envString(env: EnvironmentReader, key: string, defaultValue: string): string {
  const value = env[key]?.trim();
  return value && value.length > 0 ? value : defaultValue;
}

export function envRequiredString(env: EnvironmentReader, key: string): string {
  const value = env[key]?.trim();
  if (!value || value.length === 0) {
    throw new Error(`Variável de ambiente obrigatória ausente: ${key}`);
  }
  return value;
}

export function envNumber(env: EnvironmentReader, key: string, defaultValue: number): number {
  const value = env[key]?.trim();
  if (!value) return defaultValue;
  const parsed = Number(value);
  if (Number.isNaN(parsed)) {
    throw new Error(`Variável de ambiente ${key} não é numérica: ${value}`);
  }
  return parsed;
}

export function envList(
  env: EnvironmentReader,
  key: string,
  defaultValue: readonly string[],
): string[] {
  const value = env[key];
  if (!value) return [...defaultValue];
  return value
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}
