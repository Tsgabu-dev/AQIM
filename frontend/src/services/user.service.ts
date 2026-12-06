
import api from './api';
import type { UserProfile } from '../types/user';

export interface UpdateUserProfilePayload {
  name?: string;
  preferredLanguage?: 'en' | 'am';
}

export const getMyProfile = async (): Promise<UserProfile> => {
  const response = await api.get<UserProfile>('/users/me');

  return response.data;
};

export const updateMyProfile = async (
  payload: UpdateUserProfilePayload,
): Promise<UserProfile> => {
  const response = await api.patch<UserProfile>('/users/me', payload);

  return response.data;
};
