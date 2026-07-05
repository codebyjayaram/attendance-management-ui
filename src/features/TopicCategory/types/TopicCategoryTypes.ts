import type { FormEvent } from 'react';

export interface TopicCategory {
  id: number;
  categoryName: string;
  description: string;
  isActive: boolean;
  createdAt: string;
  createdBy: string;
  updatedAt: string;
  updatedBy: string;
}

export interface TopicCategoryFormState {
  categoryName: string;
  description: string;
  isActive: boolean;
}

export interface TopicCategoryCreatePayload {
  categoryName: string;
  description: string;
  isActive: boolean;
  createdBy: string;
  updatedBy: string;
}

export interface TopicCategoryUpdatePayload {
  categoryName: string;
  description: string;
  isActive: boolean;
  updatedBy: string;
}

export interface TopicCategoryPresenterProps {
  categories: TopicCategory[];
  formData: TopicCategoryFormState;
  isLoading: boolean;
  isSaving: boolean;
  errorMessage: string;
  editingId: number | null;
  onInputChange: (field: keyof TopicCategoryFormState, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onEdit: (category: TopicCategory) => void | Promise<void>;
  onDelete: (id: number) => void | Promise<void>;
  onCancelEdit: () => void;
}
