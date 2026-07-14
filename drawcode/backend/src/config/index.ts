export const config = {
  port: parseInt(process.env.PORT || '8000', 10),
  host: process.env.HOST || 'localhost',
  corsOrigins: process.env.CORS_ORIGINS?.split(',') || ['http://localhost:3000'],
  workspacePath: process.env.WORKSPACE_PATH || '/tmp/drawcode-workspace',
  database: {
    path: process.env.DATABASE_PATH || './data/drawcode.db',
  },
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379', 10),
  },
  ai: {
    defaultProvider: process.env.AI_PROVIDER || 'openai',
    openaiApiKey: process.env.OPENAI_API_KEY || '',
    openaiEndpoint: process.env.OPENAI_ENDPOINT || 'https://api.openai.com/v1',
    anthropicApiKey: process.env.ANTHROPIC_API_KEY || '',
    googleApiKey: process.env.GOOGLE_API_KEY || '',
    ollamaEndpoint: process.env.OLLAMA_ENDPOINT || 'http://localhost:11434',
  },
  security: {
    maxFileSize: parseInt(process.env.MAX_FILE_SIZE || '10485760', 10), // 10MB
    allowedCommands: process.env.ALLOWED_COMMANDS?.split(',') || [],
    requireCommandApproval: process.env.REQUIRE_COMMAND_APPROVAL === 'true',
  },
};
