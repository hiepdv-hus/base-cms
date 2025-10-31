import axiosInstance from './axiosConfig';
import type { UserLogin } from '@/types';

export const postLogin = async (email: string, password: string): Promise<UserLogin> => {
  try {
    const response = await axiosInstance.post<UserLogin>('/account/login', {username: email, password});
    return response.data; 
  } catch (error) {
    console.error('Error login:', error);
    throw error; 
  }
};
