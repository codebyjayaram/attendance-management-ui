import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { API_ENDPOINTS } from '../../../serviceconfigs/ApiEndpoints';
import { deleteRequest, getRequest, postRequest, putRequest } from '../../../serviceconfigs/AxiosAPI';
import { useAuth } from '../../login/context/AuthProvider';
import { StudentPresenter } from '../presenter/StudentPresenter';
import type {
  CreateStudentPayload,
  Student,
  StudentFormState,
  UpdateStudentPayload,
} from '../types/StudentTypes';

const initialFormState: StudentFormState = {
  studentName: '',
  email: '',
  mobileNumber: '',
  isActive: true,
};

export const StudentContainer = () => {
  const { session } = useAuth();
  const pageSize = 10;
  const [students, setStudents] = useState<Student[]>([]);
  const [formData, setFormData] = useState<StudentFormState>(initialFormState);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const authHeaders = useMemo(
    () =>
      session
        ? {
            Authorization: `${session.tokenType} ${session.accessToken}`,
          }
        : undefined,
    [session]
  );

  const loadStudents = async () => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      const response = await getRequest<Student[]>(API_ENDPOINTS.STUDENT.BASE, {
        headers: authHeaders,
      });
      setStudents(response);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load students.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadStudents();
  }, []);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(students.length / pageSize)),
    [students.length, pageSize]
  );

  const paginatedStudents = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return students.slice(startIndex, startIndex + pageSize);
  }, [students, currentPage, pageSize]);

  useEffect(() => {
    setCurrentPage((previousPage) => Math.min(previousPage, totalPages));
  }, [totalPages]);

  const handleInputChange = (field: keyof StudentFormState, value: string) => {
    setFormData((prevState) => ({
      ...prevState,
      [field]: field === 'isActive' ? value === 'true' : value,
    }));
  };

  const resetForm = () => {
    setFormData(initialFormState);
    setEditingId(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);
    setErrorMessage('');

    try {
      const basePayload = {
        studentName: formData.studentName.trim(),
        email: formData.email.trim(),
        mobileNumber: formData.mobileNumber.trim(),
        isActive: formData.isActive,
      };

      if (editingId) {
        const payload: UpdateStudentPayload = {
          ...basePayload,
          modifiedBy: session?.user.username ?? 'system-user',
        };
        await putRequest<Student | null, UpdateStudentPayload>(
          API_ENDPOINTS.STUDENT.BY_ID(editingId),
          payload,
          { headers: authHeaders }
        );
      } else {
        const payload: CreateStudentPayload = {
          ...basePayload,
          createdBy: session?.user.username ?? 'system-user',
          modifiedBy: session?.user.username ?? 'system-user',
        };
        await postRequest<Student | null, CreateStudentPayload>(API_ENDPOINTS.STUDENT.BASE, payload, {
          headers: authHeaders,
        });
      }

      resetForm();
      await loadStudents();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to save student.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = async (student: Student) => {
    setErrorMessage('');

    try {
      const details = await getRequest<Student>(API_ENDPOINTS.STUDENT.BY_ID(student.studentId), {
        headers: authHeaders,
      });
      setEditingId(details.studentId);
      setFormData({
        studentName: details.studentName,
        email: details.email,
        mobileNumber: details.mobileNumber,
        isActive: details.isActive,
      });
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load student details.');
    }
  };

  const handleDelete = async (id: number) => {
    setErrorMessage('');
    try {
      await deleteRequest<void>(API_ENDPOINTS.STUDENT.BY_ID(id), {
        headers: authHeaders,
      });
      setStudents((prevState) => prevState.filter((item) => item.studentId !== id));
      if (editingId === id) {
        resetForm();
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to delete student.');
    }
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) {
      return;
    }
    setCurrentPage(page);
  };

  return (
    <StudentPresenter
      students={paginatedStudents}
      formData={formData}
      isLoading={isLoading}
      isSaving={isSaving}
      errorMessage={errorMessage}
      editingId={editingId}
      currentPage={currentPage}
      totalPages={totalPages}
      totalStudents={students.length}
      onInputChange={handleInputChange}
      onSubmit={handleSubmit}
      onEdit={handleEdit}
      onDelete={handleDelete}
      onCancelEdit={resetForm}
      onPageChange={handlePageChange}
    />
  );
};
