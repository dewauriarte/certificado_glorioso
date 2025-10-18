import axios from '../lib/axios';

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  nombres: string;
  apellidos: string;
  dni?: string;
  cargo?: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  nombres: string | null;
  apellidos: string | null;
  cargo: string | null;
  roles: string[];
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
}

const authService = {
  /**
   * Login de usuario
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await axios.post('/auth/login', credentials);
    return response.data.data;
  },

  /**
   * Registro de nuevo usuario
   */
  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await axios.post('/auth/register', data);
    return response.data.data;
  },

  /**
   * Logout de usuario
   */
  async logout(refreshToken: string): Promise<void> {
    await axios.post('/auth/logout', { refreshToken });
  },

  /**
   * Obtener usuario actual
   */
  async getCurrentUser(): Promise<User> {
    const response = await axios.get('/auth/me');
    return response.data.data;
  },

  /**
   * Solicitar reseteo de contraseña
   */
  async forgotPassword(email: string): Promise<{ message: string }> {
    const response = await axios.post('/auth/forgot-password', { email });
    return response.data;
  },

  /**
   * Resetear contraseña con token
   */
  async resetPassword(token: string, newPassword: string): Promise<{ message: string }> {
    const response = await axios.post('/auth/reset-password', {
      token,
      newPassword,
    });
    return response.data;
  },

  /**
   * Cambiar contraseña del usuario autenticado
   */
  async changePassword(data: ChangePasswordData): Promise<{ message: string }> {
    const response = await axios.put('/auth/change-password', data);
    return response.data;
  },

  /**
   * Refrescar tokens
   */
  async refreshToken(refreshToken: string): Promise<{ accessToken: string; refreshToken: string }> {
    const response = await axios.post('/auth/refresh', { refreshToken });
    return response.data.data;
  },
};

export default authService;
