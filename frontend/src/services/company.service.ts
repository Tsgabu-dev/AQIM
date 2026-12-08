
import api from './api';

import type {
  Company,
  CreateCompanyPayload,
  UpdateCompanyPayload,
} from '../types/company';

// Get all companies belonging to the authenticated user.
export const getMyCompanies = async (): Promise<Company[]> => {
  const response = await api.get<Company[]>('/companies');

  return response.data;
};

// Get one company by its ID.
export const getCompany = async (
  companyId: string,
): Promise<Company> => {
  const response = await api.get<Company>(
    `/companies/${companyId}`,
  );

  return response.data;
};

// Create a new company.
export const createCompany = async (
  payload: CreateCompanyPayload,
): Promise<Company> => {
  const response = await api.post<Company>(
    '/companies',
    payload,
  );

  return response.data;
};

// Update company information.
export const updateCompany = async (
  companyId: string,
  payload: UpdateCompanyPayload,
): Promise<Company> => {
  const response = await api.patch<Company>(
    `/companies/${companyId}`,
    payload,
  );

  return response.data;
};

// Suspend a company.
export const suspendCompany = async (
  companyId: string,
): Promise<Company> => {
  const response = await api.patch<Company>(
    `/companies/${companyId}/suspend`,
  );

  return response.data;
};

// Activate a company.
export const activateCompany = async (
  companyId: string,
): Promise<Company> => {
  const response = await api.patch<Company>(
    `/companies/${companyId}/activate`,
  );

  return response.data;
};
