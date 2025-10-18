import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import authService, { type LoginCredentials, type RegisterData, type ChangePasswordData } from '../services/auth.service';

export const useAuth = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user, isAuthenticated, login: storeLogin, logout: storeLogout } = useAuthStore();

  /**
   * Query para obtener usuario actual
   */
  const { data: currentUser, isLoading: isLoadingUser } = useQuery({
    queryKey: ['currentUser'],
    queryFn: authService.getCurrentUser,
    enabled: isAuthenticated,
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutos
  });

  /**
   * Mutation para login
   */
  const loginMutation = useMutation({
    mutationFn: (credentials: LoginCredentials) => authService.login(credentials),
    onSuccess: (data) => {
      storeLogin(data.user, data.accessToken, data.refreshToken);
      queryClient.setQueryData(['currentUser'], data.user);
      
      // Redirigir según el rol
      const roles = data.user.roles || [];
      if (roles.includes('ADMIN')) {
        navigate('/admin');
      } else if (roles.includes('DIRECTOR')) {
        navigate('/director');
      } else if (roles.includes('SECRETARIA')) {
        navigate('/secretaria');
      } else if (roles.includes('DOCENTE')) {
        navigate('/docente');
      } else if (roles.includes('OPERADOR')) {
        navigate('/operador');
      } else {
        navigate('/login');
      }
    },
  });

  /**
   * Mutation para registro
   */
  const registerMutation = useMutation({
    mutationFn: (data: RegisterData) => authService.register(data),
    onSuccess: (data) => {
      storeLogin(data.user, data.accessToken, data.refreshToken);
      queryClient.setQueryData(['currentUser'], data.user);
      
      // Redirigir según el rol
      const roles = data.user.roles || [];
      if (roles.includes('ADMIN')) {
        navigate('/admin');
      } else if (roles.includes('DIRECTOR')) {
        navigate('/director');
      } else if (roles.includes('SECRETARIA')) {
        navigate('/secretaria');
      } else if (roles.includes('DOCENTE')) {
        navigate('/docente');
      } else if (roles.includes('OPERADOR')) {
        navigate('/operador');
      } else {
        navigate('/login');
      }
    },
  });

  /**
   * Mutation para logout
   */
  const logoutMutation = useMutation({
    mutationFn: (refreshToken: string) => authService.logout(refreshToken),
    onSuccess: () => {
      storeLogout();
      queryClient.clear();
      navigate('/login');
    },
    onError: () => {
      // Logout local incluso si falla el servidor
      storeLogout();
      queryClient.clear();
      navigate('/login');
    },
  });

  /**
   * Mutation para forgot password
   */
  const forgotPasswordMutation = useMutation({
    mutationFn: (email: string) => authService.forgotPassword(email),
  });

  /**
   * Mutation para reset password
   */
  const resetPasswordMutation = useMutation({
    mutationFn: ({ token, newPassword }: { token: string; newPassword: string }) =>
      authService.resetPassword(token, newPassword),
  });

  /**
   * Mutation para change password
   */
  const changePasswordMutation = useMutation({
    mutationFn: (data: ChangePasswordData) => authService.changePassword(data),
  });

  /**
   * Función helper para login
   */
  const login = (credentials: LoginCredentials) => {
    return loginMutation.mutateAsync(credentials);
  };

  /**
   * Función helper para registro
   */
  const register = (data: RegisterData) => {
    return registerMutation.mutateAsync(data);
  };

  /**
   * Función helper para logout
   */
  const logout = () => {
    const refreshToken = useAuthStore.getState().refreshToken;
    if (refreshToken) {
      return logoutMutation.mutateAsync(refreshToken);
    } else {
      storeLogout();
      queryClient.clear();
      navigate('/login');
    }
  };

  /**
   * Función helper para forgot password
   */
  const forgotPassword = (email: string) => {
    return forgotPasswordMutation.mutateAsync(email);
  };

  /**
   * Función helper para reset password
   */
  const resetPassword = (token: string, newPassword: string) => {
    return resetPasswordMutation.mutateAsync({ token, newPassword });
  };

  /**
   * Función helper para change password
   */
  const changePassword = (data: ChangePasswordData) => {
    return changePasswordMutation.mutateAsync(data);
  };

  /**
   * Verificar si está autenticado
   */
  const checkAuth = () => {
    return isAuthenticated;
  };

  /**
   * Obtener usuario actual
   */
  const getCurrentUser = () => {
    return currentUser || user;
  };

  /**
   * Verificar si tiene un rol específico
   */
  const hasRole = (role: string) => {
    const currentUserData = getCurrentUser();
    return currentUserData?.roles?.includes(role) || false;
  };

  /**
   * Verificar si tiene alguno de los roles
   */
  const hasAnyRole = (roles: string[]) => {
    const currentUserData = getCurrentUser();
    return roles.some((role) => currentUserData?.roles?.includes(role)) || false;
  };

  return {
    // Estado
    user: currentUser || user,
    isAuthenticated,
    isLoadingUser,

    // Funciones de autenticación
    login,
    register,
    logout,
    forgotPassword,
    resetPassword,
    changePassword,

    // Helpers
    checkAuth,
    getCurrentUser,
    hasRole,
    hasAnyRole,

    // Mutations (por si se necesita acceso directo)
    loginMutation,
    registerMutation,
    logoutMutation,
    forgotPasswordMutation,
    resetPasswordMutation,
    changePasswordMutation,
  };
};
