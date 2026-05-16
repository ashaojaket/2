export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  type: 'sakura' | 'light' | 'firefly';
  rotation: number;
  rotationSpeed: number;
  life: number;
  maxLife: number;
}

export interface ParticleSystemConfig {
  particleCount: number;
  spawnRate: number;
  gravity: number;
  wind: number;
  colors: string[];
}

export interface Message {
  id: string;
  type: 'proposal' | 'response' | 'notification';
  content: string;
  timestamp: number;
  senderId: string;
  receiverId?: string;
}

export interface ProposalData {
  id: string;
  content: string;
  createdAt: number;
  status: 'pending' | 'accepted' | 'rejected';
  response?: string;
  responseMessage?: string;
}

export interface StorageSchema {
  proposals: ProposalData[];
  messages: Message[];
  settings: {
    soundEnabled: boolean;
    particleDensity: 'low' | 'medium' | 'high';
  };
}
