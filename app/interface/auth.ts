export interface LoginData {
  email: string;
  password: string;
}

export interface UserInfo {
  id: string;
  name: string;
  email: string;
  role: string;
  phone_number: string;
  created_at: string;
}

export interface SpecificInfo {
  id?: string;
  business_name?: string;
  tax_id?: string;
  address?: string;
  category?: string;
  date_of_birth?: string;
  document_type?: string;
  document_number?: string;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  token?: string;
  userType?: 'merchant' | 'customer';
  user?: UserInfo;
  specificInfo?: SpecificInfo;
}

// Interface para el usuario en el mensaje de éxito
export interface LoginSuccessUser {
  id: string;
  role: string;
  isAuthenticated: boolean;
  token: string;
  email: string;
  name: string;
}

// Interface para el mensaje de éxito - ahora extiende Record<string, unknown>
export interface LoginSuccessData extends Record<string, unknown> {
  action: string;
  user: LoginSuccessUser;
}

declare global {
  interface Window {
    ReactNativeWebView?: {
      postMessage: (message: string) => void;
    };
  }
}