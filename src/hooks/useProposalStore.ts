import { create } from 'zustand';
import type { ProposalData, Message } from '@/types';

interface ProposalStore {
  proposals: ProposalData[];
  messages: Message[];
  currentProposal: ProposalData | null;
  
  createProposal: (content: string) => ProposalData;
  getProposal: (id: string) => ProposalData | undefined;
  updateProposalStatus: (id: string, status: ProposalData['status'], responseMessage?: string) => void;
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
  setCurrentProposal: (proposal: ProposalData | null) => void;
}

export const useProposalStore = create<ProposalStore>((set, get) => ({
  proposals: [],
  messages: [],
  currentProposal: null,

  createProposal: (content: string) => {
    const proposal: ProposalData = {
      id: `proposal_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      content,
      createdAt: Date.now(),
      status: 'pending',
    };

    set(state => ({
      proposals: [...state.proposals, proposal],
    }));

    return proposal;
  },

  getProposal: (id: string) => {
    return get().proposals.find(p => p.id === id);
  },

  updateProposalStatus: (id: string, status: ProposalData['status'], responseMessage?: string) => {
    set(state => ({
      proposals: state.proposals.map(p => 
        p.id === id ? { ...p, status, responseMessage } : p
      ),
      currentProposal: state.currentProposal?.id === id 
        ? { ...state.currentProposal, status, responseMessage }
        : state.currentProposal,
    }));
  },

  addMessage: (messageData) => {
    const message: Message = {
      ...messageData,
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now(),
    };

    set(state => ({
      messages: [...state.messages, message],
    }));
  },

  setCurrentProposal: (proposal) => {
    set({ currentProposal: proposal });
  },
}));
