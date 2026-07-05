import type { FormEvent } from 'react';

export interface Student {
  studentId: number;
  studentName: string;
  email: string;
  mobileNumber: string;
  isActive: boolean;
  createdBy: string;
  modifiedBy: string;
}

export interface StudentFormState {
  studentName: string;
  email: string;
  mobileNumber: string;
  isActive: boolean;
}

export interface CreateStudentPayload {
  studentName: string;
  email: string;
  mobileNumber: string;
  isActive: boolean;
  createdBy: string;
  modifiedBy: string;
}

export interface UpdateStudentPayload {
  studentName: string;
  email: string;
  mobileNumber: string;
  isActive: boolean;
  modifiedBy: string;
}

export interface StudentPresenterProps {
  students: Student[];
  formData: StudentFormState;
  isLoading: boolean;
  isSaving: boolean;
  errorMessage: string;
  editingId: number | null;
  currentPage: number;
  totalPages: number;
  totalStudents: number;
  onInputChange: (field: keyof StudentFormState, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onEdit: (student: Student) => void | Promise<void>;
  onDelete: (id: number) => void | Promise<void>;
  onCancelEdit: () => void;
  onPageChange: (page: number) => void;
}
