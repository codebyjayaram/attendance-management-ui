import { useCallback, useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { API_ENDPOINTS } from '../../../serviceconfigs/ApiEndpoints';
import { deleteRequest, getRequest, postRequest, putRequest } from '../../../serviceconfigs/AxiosAPI';
import { useAuth } from '../../login/context/AuthProvider';
import { StudentEnrollmentPresenter } from '../presenter/StudentEnrollmentPresenter';
import type {
  EnrollmentCourseOption,
  EnrollmentStudentOption,
  StudentEnrollment,
  StudentEnrollmentFormState,
  StudentEnrollmentPayload,
} from '../types/StudentEnrollmentTypes';

const initialFormState: StudentEnrollmentFormState = {
  studentId: 0,
  courseId: 0,
  academicYear: '',
  startDate: '',
  endDate: '',
  feePaid: '',
  remarks: '',
  isActive: true,
};

const formatForInput = (value: string): string => {
  if (!value) {
    return '';
  }

  const parsedDate = new Date(value);
  if (!Number.isNaN(parsedDate.getTime())) {
    const pad = (digit: number) => String(digit).padStart(2, '0');
    return `${parsedDate.getFullYear()}-${pad(parsedDate.getMonth() + 1)}-${pad(parsedDate.getDate())}T${pad(parsedDate.getHours())}:${pad(parsedDate.getMinutes())}`;
  }

  return value.length >= 16 ? value.slice(0, 16) : value;
};

const formatForApi = (value: string): string => {
  if (value.length === 16) {
    return `${value}:00`;
  }
  return value;
};

const sortStudents = (items: EnrollmentStudentOption[]): EnrollmentStudentOption[] =>
  [...(items || [])].sort((a, b) => b.studentId - a.studentId);

const sortEnrollments = (items: StudentEnrollment[]): StudentEnrollment[] =>
  [...(items || [])].sort((a, b) => b.enrollmentId - a.enrollmentId);

export const StudentEnrollmentContainer = () => {
  const { session } = useAuth();
  const pageSize = 10;
  const [enrollments, setEnrollments] = useState<StudentEnrollment[]>([]);
  const [courses, setCourses] = useState<EnrollmentCourseOption[]>([]);
  const [students, setStudents] = useState<EnrollmentStudentOption[]>([]);
  const [formData, setFormData] = useState<StudentEnrollmentFormState>(initialFormState);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [successMessage, setSuccessMessage] = useState<string>('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);

  const authHeaders = useMemo(
    () =>
      session
        ? {
            Authorization: `${session.tokenType} ${session.accessToken}`,
          }
        : undefined,
    [session]
  );

  const loadEnrollments = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      const response = await getRequest<StudentEnrollment[]>(API_ENDPOINTS.STUDENT_ENROLLMENT.BASE, {
        headers: authHeaders,
      });
      setEnrollments(sortEnrollments(response));
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load enrollments.');
    } finally {
      setIsLoading(false);
    }
  }, [authHeaders]);

  const loadCourses = useCallback(async () => {
    try {
      const response = await getRequest<EnrollmentCourseOption[]>(API_ENDPOINTS.COURSE.BASE, {
        headers: authHeaders,
      });
      setCourses(response);
      setFormData((prevState) =>
        prevState.courseId || response.length === 0
          ? prevState
          : { ...prevState, courseId: response[0].courseId }
      );
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load courses.');
    }
  }, [authHeaders]);

  const loadStudents = useCallback(async () => {
    try {
      const response = await getRequest<EnrollmentStudentOption[]>(API_ENDPOINTS.STUDENT.BASE, {
        headers: authHeaders,
      });
      const sorted = sortStudents(response);
      setStudents(sorted);
      setFormData((prevState) =>
        prevState.studentId || sorted.length === 0
          ? prevState
          : { ...prevState, studentId: sorted[0].studentId }
      );
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load students.');
    }
  }, [authHeaders]);

  useEffect(() => {
    void loadEnrollments();
    void loadCourses();
    void loadStudents();
  }, [loadCourses, loadEnrollments, loadStudents]);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(enrollments.length / pageSize)),
    [enrollments.length, pageSize]
  );

  const paginatedEnrollments = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return enrollments.slice(startIndex, startIndex + pageSize);
  }, [enrollments, currentPage, pageSize]);

  useEffect(() => {
    setCurrentPage((previousPage) => Math.min(previousPage, totalPages));
  }, [totalPages]);

  const handleInputChange = (field: keyof StudentEnrollmentFormState, value: string) => {
    setFormData((prevState) => ({
      ...prevState,
      [field]:
        field === 'studentId' || field === 'courseId'
          ? Number(value)
          : field === 'isActive'
            ? value === 'true'
            : value,
    }));
  };

  const resetForm = () => {
    setFormData({
      ...initialFormState,
      studentId: students[0]?.studentId ?? 0,
      courseId: courses[0]?.courseId ?? 0,
    });
    setEditingId(null);
  };

  const closeForm = () => {
    resetForm();
    setIsFormOpen(false);
  };

  const toggleForm = () => {
    setErrorMessage('');
    setSuccessMessage('');

    if (isFormOpen) {
      closeForm();
      return;
    }

    resetForm();
    setIsFormOpen(true);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);
    setErrorMessage('');
    setSuccessMessage('');

    if (!formData.studentId || !formData.courseId) {
      setErrorMessage('Student ID and Course ID are required.');
      setIsSaving(false);
      return;
    }

    const payload: StudentEnrollmentPayload = {
      studentId: formData.studentId,
      courseId: formData.courseId,
      academicYear: formData.academicYear.trim(),
      startDate: formatForApi(formData.startDate),
      endDate: formatForApi(formData.endDate),
      feePaid: Number(formData.feePaid),
      remarks: formData.remarks.trim(),
      isActive: formData.isActive,
      createdBy: session?.user.username ?? 'system-user',
      modifiedBy: session?.user.username ?? 'system-user',
    };

    try {
      const isEditing = editingId !== null;

      if (isEditing) {
        await putRequest<StudentEnrollment | null, StudentEnrollmentPayload>(
          API_ENDPOINTS.STUDENT_ENROLLMENT.BY_ID(editingId),
          payload,
          { headers: authHeaders }
        );
      } else {
        await postRequest<StudentEnrollment | null, StudentEnrollmentPayload>(
          API_ENDPOINTS.STUDENT_ENROLLMENT.BASE,
          payload,
          { headers: authHeaders }
        );
      }

      resetForm();
      setIsFormOpen(false);
      setSuccessMessage(isEditing ? 'Enrollment updated successfully.' : 'Enrollment created successfully.');
      await loadEnrollments();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to save enrollment.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = async (enrollment: StudentEnrollment) => {
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const details = await getRequest<StudentEnrollment>(
        API_ENDPOINTS.STUDENT_ENROLLMENT.BY_ID(enrollment.enrollmentId),
        {
          headers: authHeaders,
        }
      );

      setEditingId(details.enrollmentId);
      setFormData({
        studentId: details.studentId ?? enrollment.studentId ?? 0,
        courseId: details.courseId ?? enrollment.courseId ?? 0,
        academicYear: details.academicYear,
        startDate: formatForInput(details.startDate),
        endDate: formatForInput(details.endDate),
        feePaid: String(details.feePaid),
        remarks: details.remarks,
        isActive: details.isActive,
      });
      setIsFormOpen(true);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load enrollment details.');
    }
  };

  const handleDelete = async (id: number) => {
    setErrorMessage('');
    setSuccessMessage('');

    if (!window.confirm('Are you sure you want to delete this enrollment?')) {
      return;
    }

    try {
      await deleteRequest<void>(API_ENDPOINTS.STUDENT_ENROLLMENT.BY_ID(id), {
        headers: authHeaders,
      });
      setEnrollments((prevState) => prevState.filter((item) => item.enrollmentId !== id));
      if (editingId === id) {
        closeForm();
      }
      setSuccessMessage('Enrollment deleted successfully.');
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to delete enrollment.');
    }
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) {
      return;
    }
    setCurrentPage(page);
  };

  return (
    <StudentEnrollmentPresenter
      enrollments={paginatedEnrollments}
      courses={courses}
      students={students}
      formData={formData}
      isLoading={isLoading}
      isSaving={isSaving}
      errorMessage={errorMessage}
      successMessage={successMessage}
      editingId={editingId}
      isFormOpen={isFormOpen}
      currentPage={currentPage}
      totalPages={totalPages}
      totalEnrollments={enrollments.length}
      onInputChange={handleInputChange}
      onSubmit={handleSubmit}
      onEdit={handleEdit}
      onDelete={handleDelete}
      onToggleForm={toggleForm}
      onCancelForm={closeForm}
      onPageChange={handlePageChange}
    />
  );
};
