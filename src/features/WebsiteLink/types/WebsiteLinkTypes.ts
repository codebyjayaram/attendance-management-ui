import type { FormEvent } from 'react';

export interface WebsiteLink {
  id: number;
  websiteLink: string;
  description: string;
  remarks: string;
  isActive: boolean;
  categoryId: number;
  createdBy: string;
  createdDate: string;
  modifiedBy: string | null;
  modifiedDate: string | null;
}

export interface WebsiteLinkCategory {
  id: number;
  categoryName: string;
  isActive: boolean;
}

export interface WebsiteLinkFormState {
  websiteLink: string;
  description: string;
  remarks: string;
  isActive: boolean;
  categoryId: number;
}

export interface WebsiteLinkCreatePayload {
  websiteLink: string;
  description: string;
  remarks: string;
  isActive: boolean;
  categoryId: number;
  createdBy: string;
}

export interface WebsiteLinkUpdatePayload {
  websiteLink: string;
  description: string;
  remarks: string;
  isActive: boolean;
  categoryId: number;
  modifiedBy: string;
}

export interface WebsiteLinkPresenterProps {
  links: WebsiteLink[];
  categories: WebsiteLinkCategory[];
  formData: WebsiteLinkFormState;
  isLoading: boolean;
  isSaving: boolean;
  errorMessage: string;
  editingId: number | null;
  selectedCategoryFilter: string;
  onInputChange: (field: keyof WebsiteLinkFormState, value: string) => void;
  onCategoryFilterChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onEdit: (link: WebsiteLink) => void | Promise<void>;
  onDelete: (id: number) => void | Promise<void>;
  onCancelEdit: () => void;
}
