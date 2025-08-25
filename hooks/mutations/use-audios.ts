'use client';

import {
  useMutation,
  useQueryClient,
  type UseMutationOptions,
} from '@tanstack/react-query';
import { createAudio, updateAudio, softDeleteAudio } from '@/api/audios';
import type {
  AudioData,
  AudioSoftDeleteResponse,
  CreateAudioRequest,
} from '@/interfaces/audios';
import type { ApiResponse } from '@/interfaces';
import { audioQueries } from '@/api/audios/audios';

type CreateAudioData = ApiResponse<AudioData>;
type UpdateAudioData = ApiResponse<AudioData>;
type DeleteAudioData = ApiResponse<AudioSoftDeleteResponse>;

export function useCreateAudio(
  options?: UseMutationOptions<
    CreateAudioData,
    Error,
    CreateAudioRequest,
    unknown
  >,
) {
  const queryClient = useQueryClient();
  const { onSuccess, ...rest } = options || {};
  return useMutation<CreateAudioData, Error, CreateAudioRequest>({
    mutationKey: [audioQueries.audio.Key],
    mutationFn: (data) => createAudio(data),
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({ queryKey: [audioQueries.audio.Key] });
      onSuccess?.(data, variables, context);
    },
    ...rest,
  });
}

export function useUpdateAudio(
  audioId: string,
  options?: UseMutationOptions<
    UpdateAudioData,
    Error,
    Partial<CreateAudioRequest>,
    unknown
  >,
) {
  const queryClient = useQueryClient();
  const { onSuccess, ...rest } = options || {};
  return useMutation<UpdateAudioData, Error, Partial<CreateAudioRequest>>({
    mutationKey: [audioQueries.audioById(audioId).Key, audioId],
    mutationFn: (data) => updateAudio(audioId, data),
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({ queryKey: [audioQueries.audio.Key] });
      queryClient.invalidateQueries({
        queryKey: [audioQueries.audioById(audioId).Key, audioId],
      });
      onSuccess?.(data, variables, context);
    },
    ...rest,
  });
}

export function useSoftDeleteAudio(
  audioId: string,
  options?: UseMutationOptions<DeleteAudioData, Error, void, unknown>,
) {
  const queryClient = useQueryClient();
  const { onSuccess, ...rest } = options || {};
  return useMutation<DeleteAudioData, Error, void>({
    mutationKey: [audioQueries.deleteAudio(audioId).Key, audioId],
    mutationFn: () => softDeleteAudio(audioId),
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({ queryKey: [audioQueries.audio.Key] });
      onSuccess?.(data, variables, context);
    },
    ...rest,
  });
}
