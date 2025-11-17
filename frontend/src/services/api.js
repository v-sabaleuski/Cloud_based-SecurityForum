const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const buildQueryString = (params) => {
  const filteredParams = Object.entries(params)
    .filter(([_, value]) => value !== null && value !== undefined && value !== '')
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join('&');
  return filteredParams ? `?${filteredParams}` : '';
};

export const postsApi = {
  /**
   * Get list of posts with pagination and search
   * @param {Function} apiCall - The apiCall function from useApi hook
   * @param {Object} params - Query parameters
   * @param {number} params.page - Page number (default: 1)
   * @param {string} params.search - Search query
   * @param {number} params.page_size - Items per page
   * @returns {Promise<{count: number, next: string|null, previous: string|null, results: Array}>}
   */
  getAll: async (apiCall, params = {}) => {
    const queryString = buildQueryString(params);
    return await apiCall(`/api/v1/posts/${queryString}`);
  },

  /**
   * Get a single post by ID
   * @param {Function} apiCall - The apiCall function from useApi hook
   * @param {number} id - Post ID
   * @returns {Promise<Object>} Post object
   */
  getById: async (apiCall, id) => {
    return await apiCall(`/api/v1/posts/${id}/`);
  },

  /**
   * Create a new post
   * @param {Function} apiCall - The apiCall function from useApi hook
   * @param {Object} data - Post data
   * @param {string} data.title - Post title
   * @param {string} data.body - Post content
   * @returns {Promise<Object>} Created post object
   */
  create: async (apiCall, data) => {
    return await apiCall('/api/v1/posts/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
  },

  /**
   * Update a post
   * @param {Function} apiCall - The apiCall function from useApi hook
   * @param {number} id - Post ID
   * @param {Object} data - Updated post data
   * @returns {Promise<Object>} Updated post object
   */
  update: async (apiCall, id, data) => {
    return await apiCall(`/api/v1/posts/${id}/`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
  },

  /**
   * Delete a post
   * @param {Function} apiCall - The apiCall function from useApi hook
   * @param {number} id - Post ID
   * @returns {Promise<void>}
   */
  delete: async (apiCall, id) => {
    return await apiCall(`/api/v1/posts/${id}/`, {
      method: 'DELETE',
    });
  },

  /**
   * Get comments for a specific post
   * @param {Function} apiCall - The apiCall function from useApi hook
   * @param {number} postId - Post ID
   * @param {Object} params - Query parameters
   * @returns {Promise<Array>} Array of comments
   */
  getComments: async (apiCall, postId, params = {}) => {
    const queryString = buildQueryString(params);
    return await apiCall(`/api/v1/posts/${postId}/comments/${queryString}`);
  },

  /**
   * Add a comment to a post
   * @param {Function} apiCall - The apiCall function from useApi hook
   * @param {number} postId - Post ID
   * @param {Object} data - Comment data
   * @param {string} data.body - Comment content
   * @returns {Promise<Object>} Created comment object
   */
  addComment: async (apiCall, postId, data) => {
    return await apiCall(`/api/v1/posts/${postId}/comments/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
  },
};

export const commentsApi = {
  /**
   * Get list of comments with pagination and search
   * @param {Function} apiCall - The apiCall function from useApi hook
   * @param {Object} params - Query parameters
   * @returns {Promise<{count: number, next: string|null, previous: string|null, results: Array}>}
   */
  getAll: async (apiCall, params = {}) => {
    const queryString = buildQueryString(params);
    return await apiCall(`/api/v1/comments/${queryString}`);
  },

  /**
   * Get a single comment by ID
   * @param {Function} apiCall - The apiCall function from useApi hook
   * @param {number} id - Comment ID
   * @returns {Promise<Object>} Comment object
   */
  getById: async (apiCall, id) => {
    return await apiCall(`/api/v1/comments/${id}/`);
  },

  /**
   * Create a new comment
   * @param {Function} apiCall - The apiCall function from useApi hook
   * @param {Object} data - Comment data
   * @param {number} data.post - Post ID
   * @param {string} data.body - Comment content
   * @returns {Promise<Object>} Created comment object
   */
  create: async (apiCall, data) => {
    return await apiCall('/api/v1/comments/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
  },

  /**
   * Update a comment
   * @param {Function} apiCall - The apiCall function from useApi hook
   * @param {number} id - Comment ID
   * @param {Object} data - Updated comment data
   * @returns {Promise<Object>} Updated comment object
   */
  update: async (apiCall, id, data) => {
    return await apiCall(`/api/v1/comments/${id}/`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
  },

  /**
   * Delete a comment
   * @param {Function} apiCall - The apiCall function from useApi hook
   * @param {number} id - Comment ID
   * @returns {Promise<void>}
   */
  delete: async (apiCall, id) => {
    return await apiCall(`/api/v1/comments/${id}/`, {
      method: 'DELETE',
    });
  },
};

export const profilesApi = {
  /**
   * Get list of profiles with pagination and search
   * @param {Function} apiCall - The apiCall function from useApi hook
   * @param {Object} params - Query parameters
   * @returns {Promise<{count: number, next: string|null, previous: string|null, results: Array}>}
   */
  getAll: async (apiCall, params = {}) => {
    const queryString = buildQueryString(params);
    return await apiCall(`/api/v1/profiles/${queryString}`);
  },

  /**
   * Get a profile by ID
   * @param {Function} apiCall - The apiCall function from useApi hook
   * @param {number} id - Profile ID
   * @returns {Promise<Object>} Profile object
   */
  getById: async (apiCall, id) => {
    return await apiCall(`/api/v1/profiles/${id}/`);
  },

  /**
   * Get current user's profile
   * @param {Function} apiCall - The apiCall function from useApi hook
   * @returns {Promise<Object>} Profile object
   */
  getMe: async (apiCall) => {
    return await apiCall('/api/v1/profiles/me/');
  },

  /**
   * Create a profile
   * @param {Function} apiCall - The apiCall function from useApi hook
   * @param {Object} data - Profile data
   * @returns {Promise<Object>} Created profile object
   */
  create: async (apiCall, data) => {
    return await apiCall('/api/v1/profiles/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
  },

  /**
   * Update a profile
   * @param {Function} apiCall - The apiCall function from useApi hook
   * @param {number} id - Profile ID
   * @param {Object} data - Updated profile data
   * @returns {Promise<Object>} Updated profile object
   */
  update: async (apiCall, id, data) => {
    return await apiCall(`/api/v1/profiles/${id}/`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
  },

  /**
   * Delete a profile
   * @param {Function} apiCall - The apiCall function from useApi hook
   * @param {number} id - Profile ID
   * @returns {Promise<void>}
   */
  delete: async (apiCall, id) => {
    return await apiCall(`/api/v1/profiles/${id}/`, {
      method: 'DELETE',
    });
  },
};

/**
 * Fetch data without authentication (for public GET requests)
 * @param {string} endpoint - API endpoint (including query string)
 * @returns {Promise<any>} Response data
 */
export const publicFetch = async (endpoint) => {
  try {
    const url = `${API_BASE_URL}${endpoint}`;
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.detail || `HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Public API call failed:', error);
    throw error;
  }
};
