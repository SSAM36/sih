import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from './info';

// Create Supabase client
export const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

// API base URL for our server functions
export const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-8c375476`;

// Helper function to make authenticated API calls
export async function apiCall(endpoint: string, options: RequestInit = {}) {
  try {
    // Get current session
    const { data: { session } } = await supabase.auth.getSession();
    
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    // Add auth token if available
    if (session?.access_token) {
      headers['Authorization'] = `Bearer ${session.access_token}`;
    } else {
      headers['Authorization'] = `Bearer ${publicAnonKey}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`API call failed for ${endpoint}:`, error);
    throw error;
  }
}

// Authentication helper functions
export const auth = {
  signUp: async (email: string, password: string, name: string, role: string = 'researcher') => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({ email, password, name, role }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Signup failed');
      }

      return data;
    } catch (error) {
      console.error('Signup error:', error);
      throw error;
    }
  },

  signIn: async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        throw error;
      }

      return data;
    } catch (error) {
      console.error('Signin error:', error);
      throw error;
    }
  },

  signOut: async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        throw error;
      }
    } catch (error) {
      console.error('Signout error:', error);
      throw error;
    }
  },

  getSession: async () => {
    try {
      const { data: { session }, error } = await supabase.auth.getSession();
      if (error) {
        throw error;
      }
      return session;
    } catch (error) {
      console.error('Get session error:', error);
      return null;
    }
  },

  getUser: async () => {
    try {
      const { data: { user }, error } = await supabase.auth.getUser();
      if (error) {
        throw error;
      }
      return user;
    } catch (error) {
      console.error('Get user error:', error);
      return null;
    }
  }
};

// Data management helper functions
export const dataAPI = {
  uploadDataset: async (datasetData: any) => {
    return await apiCall('/datasets', {
      method: 'POST',
      body: JSON.stringify(datasetData),
    });
  },

  getDatasets: async () => {
    return await apiCall('/datasets');
  },

  uploadFile: async (file: File, type: string = 'datasets') => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);

    const session = await auth.getSession();
    const headers: Record<string, string> = {};
    
    if (session?.access_token) {
      headers['Authorization'] = `Bearer ${session.access_token}`;
    }

    const response = await fetch(`${API_BASE_URL}/upload`, {
      method: 'POST',
      headers,
      body: formData,
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'Upload failed');
    }

    return data;
  },

  identifySpecies: async (imageData: string, analysisType: string = 'visual') => {
    return await apiCall('/identify-species', {
      method: 'POST',
      body: JSON.stringify({ imageData, analysisType }),
    });
  },

  analyzeMorphometrics: async (imageData: string, measurementType: string = 'otolith') => {
    return await apiCall('/morphometric-analysis', {
      method: 'POST',
      body: JSON.stringify({ imageData, measurementType }),
    });
  },

  getEnvironmentalCorrelation: async (species: string, location: string) => {
    return await apiCall(`/environmental-correlation?species=${encodeURIComponent(species)}&location=${encodeURIComponent(location)}`);
  },

  getUserProfile: async () => {
    return await apiCall('/user/profile');
  },

  updateUserProfile: async (profileData: any) => {
    return await apiCall('/user/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }
};

// Real-time subscriptions helper
export const subscriptions = {
  onAuthStateChange: (callback: (event: string, session: any) => void) => {
    return supabase.auth.onAuthStateChange(callback);
  }
};