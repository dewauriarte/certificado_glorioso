/**
 * Utilidades para autenticación y manejo de estado
 */

/**
 * Limpia el estado de autenticación del localStorage
 */
export function clearAuthState(): void {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  localStorage.removeItem('user');
  localStorage.removeItem('auth-storage');
  console.log('Estado de autenticación limpiado');
}

/**
 * Valida que el estado de autenticación sea consistente
 * Retorna true si es válido, false si está corrupto
 */
export function validateAuthState(): boolean {
  try {
    const authStorage = localStorage.getItem('auth-storage');
    if (!authStorage) {
      return true; // No hay estado, es válido
    }

    const parsed = JSON.parse(authStorage);
    const state = parsed.state;

    // Si dice que está autenticado pero no hay usuario o no hay roles
    if (state?.isAuthenticated && state?.user) {
      if (!state.user.roles || state.user.roles.length === 0) {
        console.warn('Estado corrupto: Usuario autenticado sin roles');
        return false;
      }
      if (!state.user.id || !state.user.username) {
        console.warn('Estado corrupto: Datos de usuario incompletos');
        return false;
      }
    }

    return true;
  } catch (error) {
    console.error('Error validando estado de autenticación:', error);
    return false;
  }
}

/**
 * Limpia el estado de autenticación si está corrupto
 */
export function cleanCorruptedAuthState(): void {
  if (!validateAuthState()) {
    console.warn('Limpiando estado de autenticación corrupto...');
    clearAuthState();
    window.location.href = '/login';
  }
}
