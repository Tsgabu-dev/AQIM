
export type CompanyStatus = 'ACTIVE' | 'SUSPENDED';

export interface Company {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  status: CompanyStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCompanyPayload {
  name: string;
  description?: string;
}

export interface UpdateCompanyPayload {
  name?: string;
  description?: string;
}
