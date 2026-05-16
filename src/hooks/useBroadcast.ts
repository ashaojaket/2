import { useEffect, useRef, useCallback } from 'react';
import { useProposalStore } from './useProposalStore';
import type { Message, ProposalData } from '@/types';

interface BroadcastMessage {
  type: 'proposal_created' | 'response_sent' | 'notification';
  payload: ProposalData | Message | { proposalId: string; status: string; message: string };
}

export function useBroadcast() {
  const channelRef = useRef<BroadcastChannel | null>(null);
  const { addMessage, updateProposalStatus, proposals } = useProposalStore();

  useEffect(() => {
    channelRef.current = new BroadcastChannel('wuxia_proposal_channel');

    channelRef.current.onmessage = (event: MessageEvent<BroadcastMessage>) => {
      const { type, payload } = event.data;

      switch (type) {
        case 'proposal_created': {
          const proposal = payload as ProposalData;
          useProposalStore.setState(state => ({
            proposals: [...state.proposals, proposal],
          }));
          break;
        }

        case 'response_sent': {
          const response = payload as { proposalId: string; status: string; message: string };
          updateProposalStatus(
            response.proposalId, 
            response.status as ProposalData['status'],
            response.message
          );
          break;
        }

        case 'notification': {
          const message = payload as Message;
          addMessage({
            type: message.type,
            content: message.content,
            senderId: message.senderId,
            receiverId: message.receiverId,
          });
          break;
        }
      }
    };

    return () => {
      channelRef.current?.close();
    };
  }, [addMessage, updateProposalStatus]);

  const broadcastProposal = useCallback((proposal: ProposalData) => {
    channelRef.current?.postMessage({
      type: 'proposal_created',
      payload: proposal,
    });
  }, []);

  const broadcastResponse = useCallback((proposalId: string, status: string, message: string) => {
    channelRef.current?.postMessage({
      type: 'response_sent',
      payload: { proposalId, status, message },
    });
  }, []);

  const broadcastNotification = useCallback((message: Omit<Message, 'id' | 'timestamp'>) => {
    channelRef.current?.postMessage({
      type: 'notification',
      payload: message,
    });
  }, []);

  return {
    broadcastProposal,
    broadcastResponse,
    broadcastNotification,
  };
}
