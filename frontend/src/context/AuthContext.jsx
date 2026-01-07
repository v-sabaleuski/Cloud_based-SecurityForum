import { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { decodeToken, isTokenExpired } from '../utils/tokenUtils';

const API_BASE_URL = import.meta.env.VITE_API_URL || '';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [tokens, setTokens] = useState({
    access: null,
    refresh: null
  });

  const refreshAccessToken = useCallback(async () => {
    const refreshToken = localStorage.getItem('refreshToken');
    
    if (!refreshToken) {
      return false;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/token/refresh/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          refresh: refreshToken
        })
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('accessToken', data.access);
        setTokens(prev => ({ ...prev, access: data.access }));
        return data.access;
      } else {
        logout();
        return false;
      }
    } catch (error) {
      console.error('Failed to refresh token:', error);
      return false;
    }
  }, []);

  // Export to make authenticated API calls
  const authenticatedFetch = useCallback(async (url, options = {}) => {
    let accessToken = localStorage.getItem('accessToken');

    // If no token exists, attempt to refresh (refreshAccessToken handles logout)
    if (!accessToken) {
      accessToken = await refreshAccessToken();
      if (!accessToken) {
        throw new Error('No valid authentication token');
      }
    }

    // Check if existing token is expired
    if (accessToken && isTokenExpired(accessToken)) {
      accessToken = await refreshAccessToken();
      if (!accessToken) {
        throw new Error('Failed to refresh token');
      }
    }

    const response = await fetch(url, {
      ...options,
      headers: {
        ...options.headers,
        'Authorization': `Bearer ${accessToken}`,
      }
    });

    if (response.status === 401) {
      accessToken = await refreshAccessToken();
      if (accessToken) {
        return fetch(url, {
          ...options,
          headers: {
            ...options.headers,
            'Authorization': `Bearer ${accessToken}`,
          }
        });
      }
    }

    return response;
  }, [refreshAccessToken]);

  useEffect(() => {
    const initAuth = async () => {
      const accessToken = localStorage.getItem('accessToken');
      const refreshToken = localStorage.getItem('refreshToken');

      if (!accessToken || !refreshToken) {
        setIsLoading(false);
        return;
      }

      try {
        const verifyResponse = await fetch(`${API_BASE_URL}/api/v1/token/verify/`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            token: accessToken
          })
        });

        if (verifyResponse.ok) {
          const decoded = decodeToken(accessToken);
          
          const user = {
            id: decoded.user_id,
            username: decoded.username || decoded.email,
            email: decoded.email,
          };

          setCurrentUser(user);
          setTokens({ access: accessToken, refresh: refreshToken });
        } else {
          const newAccessToken = await refreshAccessToken();
          if (newAccessToken) {
            const decoded = decodeToken(newAccessToken);
            const user = {
              id: decoded.user_id,
              username: decoded.username || decoded.email,
              email: decoded.email,
            };
            setCurrentUser(user);
            setTokens({ access: newAccessToken, refresh: refreshToken });
          } else {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
          }
        }
      } catch (error) {
        console.error('Failed to verify token:', error);
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
      }

      setIsLoading(false);
    };

    initAuth();
  }, [refreshAccessToken]);

  useEffect(() => {
    if (!tokens.access) return;

    const decoded = decodeToken(tokens.access);
    if (!decoded || !decoded.exp) return;

    // Calculate time until token expiry (refresh 5 minutes before expiry)
    const expirationTime = decoded.exp * 1000;
    const currentTime = Date.now();
    const timeUntilRefresh = expirationTime - currentTime - (5 * 60 * 1000);

    if (timeUntilRefresh > 0) {
      const refreshTimer = setTimeout(async () => {
        await refreshAccessToken();
      }, timeUntilRefresh);

      return () => clearTimeout(refreshTimer);
    }
  }, [tokens.access, refreshAccessToken]);

  const login = async (username, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/token/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username,
          password
        })
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('accessToken', data.access);
        localStorage.setItem('refreshToken', data.refresh);
        
        const decoded = decodeToken(data.access);
        
        // Extract user information from token
        const user = {
          id: decoded.user_id,
          username: decoded.username || username,
          email: decoded.email,
        };

        setCurrentUser(user);
        setTokens({
          access: data.access,
          refresh: data.refresh
        });

        return { success: true, user };
      } else {
        // Handle django errors
        const errorMessage = data.detail || 
                           data.non_field_errors?.[0] || 
                           'Invalid username or password';
        return { success: false, error: errorMessage };
      }
    } catch (error) {
      console.error('Login failed:', error);
      return { 
        success: false, 
        error: 'Network error. Please check your connection and try again.' 
      };
    }
  };

  const logout = useCallback(() => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    
    setCurrentUser(null);
    setTokens({ access: null, refresh: null });
  }, []);

  const isLoggedIn = !!currentUser && !!tokens.access;

  const value = {
    currentUser,
    isLoggedIn,
    isLoading,
    login,
    logout,
    tokens,
    refreshAccessToken,
    authenticatedFetch, 
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
