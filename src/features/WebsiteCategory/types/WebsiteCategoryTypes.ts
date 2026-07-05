import type { FormEvent } from 'react';

export interface WebsiteCategory {
  id: number;
  categoryName: string;
  description: string;
  isActive: boolean;
  createdBy: string;
  createdDate: string;
  modifiedBy: string | null;
  modifiedDate: string | null;
}

export interface WebsiteCategoryFormState {
  categoryName: string;
  description: string;
  isActive: boolean;
}

export interface WebsiteCategoryCreatePayload {
  categoryName: string;
  description: string;
  isActive: boolean;
  createdBy: string;
}

export interface WebsiteCategoryUpdatePayload {
  categoryName: string;
  description: string;
  isActive: boolean;
  createdBy: string;
}

export interface WebsiteCategoryPresenterProps {
  categories: WebsiteCategory[];
  formData: WebsiteCategoryFormState;
  isLoading: boolean;
  isSaving: boolean;
  errorMessage: string;
  editingId: number | null;
  onInputChange: (field: keyof WebsiteCategoryFormState, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onEdit: (category: WebsiteCategory) => void | Promise<void>;
  onDelete: (id: number) => void | Promise<void>;
  onCancelEdit: () => void;
}
