import type { FormEvent } from 'react';

export interface ProjectMaster {
  projectId: number;
  projectName: string;
  description: string;
  startDate: string;
  endDate: string;
  createdDate?: string;
}

export interface ProjectMasterFormState {
  projectName: string;
  description: string;
  startDate: string;
  endDate: string;
}

export interface ProjectMasterCreatePayload {
  projectName: string;
  description: string;
  startDate: string;
  endDate: string;
}

export interface ProjectMasterUpdatePayload {
  projectName: string;
  description: string;
  startDate: string;
  endDate: string;
}

export interface ProjectMasterPresenterProps {
  projects: ProjectMaster[];
  formData: ProjectMasterFormState;
  isLoading: boolean;
  isSaving: boolean;
  errorMessage: string;
  editingId: number | null;
  onInputChange: (field: keyof ProjectMasterFormState, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onEdit: (project: ProjectMaster) => void | Promise<void>;
  onDelete: (projectId: number) => void | Promise<void>;
  onCancelEdit: () => void;
}

