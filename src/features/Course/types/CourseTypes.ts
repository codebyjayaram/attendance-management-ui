import type { FormEvent } from 'react';

export interface Course {
  courseId: number;
  courseName: string;
  courseDurationDays: number;
  courseFee: number;
  isActive: boolean;
  createdBy: string;
  modifiedBy: string;
}

export interface CourseFormState {
  courseName: string;
  courseDurationDays: number;
  courseFee: number;
  isActive: boolean;
}

export interface CreateCoursePayload {
  courseName: string;
  courseDurationDays: number;
  courseFee: number;
  isActive: boolean;
  createdBy: string;
  modifiedBy: string;
}

export interface UpdateCoursePayload {
  courseId: number;
  courseName: string;
  courseDurationDays: number;
  courseFee: number;
  isActive: boolean;
  createdBy: string;
  modifiedBy: string;
}

export interface CoursePresenterProps {
  courses: Course[];
  formData: CourseFormState;
  isLoading: boolean;
  isSaving: boolean;
  errorMessage: string;
  editingId: number | null;
  currentPage: number;
  totalPages: number;
  totalCourses: number;
  onInputChange: (field: keyof CourseFormState, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onEdit: (course: Course) => void | Promise<void>;
  onDelete: (id: number) => void | Promise<void>;
  onCancelEdit: () => void;
  onPageChange: (page: number) => void;
}
