export enum CreatorMode {
  WEB_ARCHITECT = 'WEB_ARCHITECT',
  GAME_ENGINE = 'GAME_ENGINE',
  APP_FORGE = 'APP_FORGE',
  NEURAL_AUTOMATION = 'NEURAL_AUTOMATION',
  OMNI_MENTOR = 'OMNI_MENTOR'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  codeBlock?: string;
  timestamp: number;
}

export interface ProjectStats {
  cpuLoad: number;
  memoryUsage: number;
  activeModules: number;
  deploymentStatus: 'IDLE' | 'DEPLOYING' | 'LIVE' | 'ERROR';
}

export interface DeploymentConfig {
  platform: 'Vercel' | 'Netlify' | 'AWS' | 'Steam' | 'PlayStore';
  status: string;
}