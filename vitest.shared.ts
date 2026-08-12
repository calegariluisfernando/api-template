import { resolve } from 'node:path';

// Aliases compartilhados dos configs do Vitest — espelham o "paths" do tsconfig.json.
export const aliases = {
  '@app': resolve(__dirname, 'src/app'),
  '@bootstrap': resolve(__dirname, 'src/bootstrap'),
  '@config': resolve(__dirname, 'src/config'),
  '@database': resolve(__dirname, 'src/database'),
  '@routes': resolve(__dirname, 'src/routes'),
  '@': resolve(__dirname, 'src'),
};
