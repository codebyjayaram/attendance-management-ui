import type { FormEvent } from 'react';

export interface StudentSession {
  sessionId: number;
  studentId: number;
  studentName: string;
  googleDriveLink: string;
  googleMeetingLink: string;
  remarks: string;
  isActive: boolean;
  createdBy: string;
  modifiedBy: string;
}

export interface StudentSessionFormState {
  studentId: number;
  googleDriveLink: string;
  googleMeetingLink: string;
  remarks: string;
  isActive: boolean;
}

export interface StudentSessionCreatePayload {
  studentId: number;
  googleDriveLink: string;
  googleMeetingLink: string;
  remarks: string;
  isActive: boolean;
  createdBy: string;
  modifiedBy: string;
}

export interface StudentSessionUpdatePayload extends StudentSessionCreatePayload {
  sessionId: number;
}

export interface StudentOption {
  studentId: number;
  studentName: string;
}

export interface StudentSessionPresenterProps {
  sessions: StudentSession[];
  students: StudentOption[];
  formData: StudentSessionFormState;
  isLoading: boolean;
  isSaving: boolean;
  errorMessage: string;
  successMessage: string;
  editingId: number | null;
  isFormOpen: boolean;
  currentPage: number;
  totalPages: number;
  totalSessions: number;
  onInputChange: (field: keyof StudentSessionFormState, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onEdit: (session: StudentSession) => void | Promise<void>;
  onDelete: (id: number) => void | Promise<void>;
  onToggleForm: () => void;
  onCancelForm: () => void;
  onPageChange: (page: number) => void;
}
