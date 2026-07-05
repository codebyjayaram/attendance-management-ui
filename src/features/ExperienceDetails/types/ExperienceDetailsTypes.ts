import type { FormEvent } from 'react';

export interface ExperienceDetails {
  experienceId: number;
  categoryId: number;
  categoryName: string;
  projectId: number;
  projectName: string;
  title: string;
  details: string;
  realTimeAnalogy: string;
  flowExplanation: string;
  toolsUsed: string;
  documents: string;
  referenceLink: string;
  remarks: string;
  createdDate?: string;
  modifiedDate?: string;
}

export interface ExperienceDetailsFormState {
  categoryId: number;
  projectId: number;
  title: string;
  details: string;
  realTimeAnalogy: string;
  flowExplanation: string;
  toolsUsed: string;
  documents: string;
  referenceLink: string;
  remarks: string;
}

export interface ExperienceDetailsPayload {
  categoryId: number;
  projectId: number;
  title: string;
  details: string;
  realTimeAnalogy: string;
  flowExplanation: string;
  toolsUsed: string;
  documents: string;
  referenceLink: string;
  remarks: string;
}

export interface ExperienceDetailsPresenterProps {
  experiences: ExperienceDetails[];
  categories: { id: number; name: string }[];
  projects: { id: number; name: string }[];
  formData: ExperienceDetailsFormState;
  isLoading: boolean;
  isSaving: boolean;
  errorMessage: string;
  editingId: number | null;
  onInputChange: (field: keyof ExperienceDetailsFormState, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onEdit: (experience: ExperienceDetails) => void | Promise<void>;
  onDelete: (experienceId: number) => void | Promise<void>;
  onCancelEdit: () => void;
}

