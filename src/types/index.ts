export type User = {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  company_id: string;
  role: string;
  created_at: string;
  updated_at: string;
};

export type AuthError = {
  message: string;
};
