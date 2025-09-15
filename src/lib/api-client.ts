import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';

class ApiClient {
  private authClient: AxiosInstance;
  private transactionsClient: AxiosInstance;

  constructor() {
    // Cliente para el servicio de autenticación
    this.authClient = axios.create({
      baseURL: process.env.NEXT_PUBLIC_AUTH_API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Cliente para el servicio de transacciones
    this.transactionsClient = axios.create({
      baseURL: process.env.NEXT_PUBLIC_TRANSACTIONS_API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Interceptor para agregar el token a las peticiones
    const addAuthToken = (config: AxiosRequestConfig) => {
      const token = useAuthStore.getState().accessToken;
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    };

    // Interceptor para manejar errores
    const handleError = (error: any) => {
      if (error.response?.status === 401) {
        useAuthStore.getState().logout();
        window.location.href = '/login';
      }
      return Promise.reject(error);
    };

    // Aplicar interceptores
    this.authClient.interceptors.request.use(addAuthToken);
    this.transactionsClient.interceptors.request.use(addAuthToken);
    
    this.authClient.interceptors.response.use((response) => response, handleError);
    this.transactionsClient.interceptors.response.use((response) => response, handleError);
  }

  // Auth endpoints
  auth = {
    register: (data: RegisterData) => 
      this.authClient.post('/api/auth/register', data),
    
    login: (data: LoginData) => 
      this.authClient.post('/api/auth/login', data),
    
    getProfile: () => 
      this.authClient.get('/api/profile'),
    
    updateProfile: (data: UpdateProfileData) => 
      this.authClient.put('/api/profile', data),
  };

  // Transactions endpoints
  transactions = {
    create: (data: CreateTransactionData) => 
      this.transactionsClient.post('/api/transactions', data),
    
    getAll: (params?: TransactionFilters) => 
      this.transactionsClient.get('/api/transactions', { params }),
    
    update: (id: string, data: UpdateTransactionData) => 
      this.transactionsClient.put(`/api/transactions/${id}`, data),
    
    delete: (id: string) => 
      this.transactionsClient.delete(`/api/transactions/${id}`),
  };

  // Analytics endpoints
  analytics = {
    getSummary: () => 
      this.transactionsClient.get('/api/analytics/summary'),
  };

  // Reports endpoints
  reports = {
    generateCSV: (data: { startDate: string; endDate: string }) => 
      this.transactionsClient.post('/api/reports/csv', data, {
        responseType: 'blob',
      }),
  };
}

// Types
export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface UpdateProfileData {
  firstName?: string;
  lastName?: string;
  currencyPreference?: string;
  theme?: string;
}

export interface CreateTransactionData {
  type: 'income' | 'expense';
  amount: number;
  description: string;
  category: string;
  date: string;
}

export interface UpdateTransactionData extends Partial<CreateTransactionData> {}

export interface TransactionFilters {
  startDate?: string;
  endDate?: string;
  type?: 'income' | 'expense';
}

export const apiClient = new ApiClient();