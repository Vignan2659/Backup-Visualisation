import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env file
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

// Validate required environment variables
const requiredEnvVars = ['RESTIC_REPOSITORY', 'RESTIC_PASSWORD'];
const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);

if (missingVars.length > 0) {
  throw new Error(`Missing required environment variables: ${missingVars.join(', ')}`);
}

export const config = {
  restic: {
    binaryPath: process.env.RESTIC_BINARY_PATH || 'restic',
    repository: process.env.RESTIC_REPOSITORY!,
    password: process.env.RESTIC_PASSWORD!,
  },
  port: parseInt(process.env.PORT || '3002', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
} as const;

export type Config = typeof config;
