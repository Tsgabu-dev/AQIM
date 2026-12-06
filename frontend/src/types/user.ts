export interface UserProfile {
  id: string;
  email: string;
  name: string | null;
  preferredLanguage: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}