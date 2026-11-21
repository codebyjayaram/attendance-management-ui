import type { FormEvent } from 'react';

export interface StudentEnrollment {
  enrollmentId: number;
  studentId?: number;
  courseId?: number;
  studentName: string;
  courseName: string;
  academicYear: string;
  startDate: string;
  endDate: string;
  feePaid: number;
  remarks: string;
  isActive: boolean;
  createdBy: string;
  modifiedBy: string;
}

export interface StudentEnrollmentFormState {
  studentId: number;
  courseId: number;
  academicYear: string;
  startDate: string;
  endDate: string;
  feePaid: string;
  remarks: string;
  isActive: boolean;
}

export interface StudentEnrollmentPayload {
  studentId: number;
  courseId: number;
  academicYear: string;
  startDate: string;
  endDate: string;
  feePaid: number;
  remarks: string;
  isActive: boolean;
  createdBy: string;
  modifiedBy: string;
}

export interface EnrollmentCourseOption {
  courseId: number;
  courseName: string;
}

export interface EnrollmentStudentOption {
  studentId: number;
  studentName: string;
}

export interface StudentEnrollmentPresenterProps {
  enrollments: StudentEnrollment[];
  courses: EnrollmentCourseOption[];
  students: EnrollmentStudentOption[];
  formData: StudentEnrollmentFormState;
  isLoading: boolean;
  isSaving: boolean;
  errorMessage: string;
  successMessage: string;
  editingId: number | null;
  isFormOpen: boolean;
  currentPage: number;
  totalPages: number;
  totalEnrollments: number;
  onInputChange: (field: keyof StudentEnrollmentFormState, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onEdit: (enrollment: StudentEnrollment) => void | Promise<void>;
  onDelete: (id: number) => void | Promise<void>;
  onToggleForm: () => void;
  onCancelForm: () => void;
  onPageChange: (page: number) => void;
}
