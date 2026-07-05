import type { FormEvent } from 'react';

export interface TechCategory {
  categoryId: number;
  categoryName: string;
  description: string;
  createdDate: string;
}

export interface TechCategoryFormState {
  categoryName: string;
  description: string;
}

export interface TechCategoryCreatePayload {
  categoryName: string;
  description: string;
}

export interface TechCategoryUpdatePayload {
  categoryName: string;
  description: string;
}

export interface TechCategoryPresenterProps {
  categories: TechCategory[];
  formData: TechCategoryFormState;
  isLoading: boolean;
  isSaving: boolean;
  errorMessage: string;
  editingId: number | null;
  onInputChange: (field: keyof TechCategoryFormState, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onEdit: (category: TechCategory) => void | Promise<void>;
  onDelete: (id: number) => void | Promise<void>;
  onCancelEdit: () => void;
}
