import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { VCD, Transaction, PaymentMethod } from '@/backend';

export function useGetAllVCDs() {
  const { actor, isFetching } = useActor();

  return useQuery<VCD[]>({
    queryKey: ['vcds'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllVCDs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetVCD(id: string) {
  const { actor, isFetching } = useActor();

  return useQuery<VCD | null>({
    queryKey: ['vcd', id],
    queryFn: async () => {
      if (!actor || !id) return null;
      try {
        return await actor.getVCD(id);
      } catch (error) {
        console.error('Error fetching VCD:', error);
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useGetAllTransactions() {
  const { actor, isFetching } = useActor();

  return useQuery<Transaction[]>({
    queryKey: ['transactions'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllTransactions();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRentVCD() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ vcdId, paymentMethod }: { vcdId: string; paymentMethod: PaymentMethod }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.rentVCD(vcdId, paymentMethod);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vcds'] });
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
    },
  });
}

export function usePurchaseVCD() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ vcdId, paymentMethod }: { vcdId: string; paymentMethod: PaymentMethod }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.purchaseVCD(vcdId, paymentMethod);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vcds'] });
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
    },
  });
}

export function useReturnVCD() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (transactionId: string) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.returnVCD(transactionId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vcds'] });
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
    },
  });
}
