import type { FormEvent } from 'react';

export interface SoftwareResource {
  id: number;
  softwareName: string;
  version: string;
  downloadLink: string;
  referenceLink: string;
  categoryId: number;
  categoryName: string;
  description: string;
  isActive: boolean;
  createdAt: string;
  createdBy: string;
  updatedAt: string;
  updatedBy: string;
}

export interface SoftwareResourceFormState {
  softwareName: string;
  version: string;
  categoryId: number;
  downloadLink: string;
  referenceLink: string;
  description: string;
  isActive: boolean;
}

export interface SoftwareResourcePayload {
  softwareName: string;
  version: string;
  downloadLink: string;
  referenceLink: string;
  categoryId: number;
  description: string;
  isActive: boolean;
  createdBy: string;
  updatedBy: string;
}

export interface SoftwareResourceCategory {
  id: number;
  categoryName: string;
  isActive: boolean;
}

export interface SoftwareResourcePresenterProps {
  resources: SoftwareResource[];
  categories: SoftwareResourceCategory[];
  formData: SoftwareResourceFormState;
  isLoading: boolean;
  isSaving: boolean;
  errorMessage: string;
  successMessage: string;
  editingId: number | null;
  isFormOpen: boolean;
  selectedCategoryFilter: string;
  totalFilteredResources: number;
  currentPage: number;
  totalPages: number;
  onInputChange: (field: keyof SoftwareResourceFormState, value: string) => void;
  onCategoryFilterChange: (value: string) => void;
  onPageChange: (page: number) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onEdit: (resource: SoftwareResource) => void | Promise<void>;
  onDelete: (id: number) => void | Promise<void>;
  onToggleForm: () => void;
  onCancelForm: () => void;
}
