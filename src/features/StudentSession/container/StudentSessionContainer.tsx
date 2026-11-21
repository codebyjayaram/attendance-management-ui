import { useCallback, useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { API_ENDPOINTS } from '../../../serviceconfigs/ApiEndpoints';
import { deleteRequest, getRequest, postRequest, putRequest } from '../../../serviceconfigs/AxiosAPI';
import { useAuth } from '../../login/context/AuthProvider';
import { StudentSessionPresenter } from '../presenter/StudentSessionPresenter';
import type {
  StudentOption,
  StudentSession,
  StudentSessionCreatePayload,
  StudentSessionFormState,
  StudentSessionUpdatePayload,
} from '../types/StudentSessionTypes';

const initialFormState: StudentSessionFormState = {
  studentId: 0,
  googleDriveLink: '',
  googleMeetingLink: '',
  remarks: '',
  isActive: true,
};

export const StudentSessionContainer = () => {
  const { session } = useAuth();
  const pageSize = 10;
  const [sessions, setSessions] = useState<StudentSession[]>([]);
  const [students, setStudents] = useState<StudentOption[]>([]);
  const [formData, setFormData] = useState<StudentSessionFormState>(initialFormState);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [successMessage, setSuccessMessage] = useState<string>('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingCreatedBy, setEditingCreatedBy] = useState<string>('system-user');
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

  const sortStudents = (items: StudentOption[]): StudentOption[] => {
    return [...(items || [])].sort((a, b) => b.studentId - a.studentId);
  };

  const sortSessions = (items: StudentSession[]): StudentSession[] => {
    return [...(items || [])].sort((a, b) => {
      const studentDiff = b.studentId - a.studentId;
      if (studentDiff !== 0) {
        return studentDiff;
      }
      return b.sessionId - a.sessionId;
    });
  };

  const loadSessions = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      const response = await getRequest<StudentSession[]>(API_ENDPOINTS.STUDENT_SESSION.BASE, {
        headers: authHeaders,
      });
      setSessions(sortSessions(response));
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load student sessions.');
    } finally {
      setIsLoading(false);
    }
  }, [authHeaders]);

  const loadStudents = useCallback(async () => {
    try {
      const response = await getRequest<StudentOption[]>(API_ENDPOINTS.STUDENT.BASE, {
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
    void loadSessions();
    void loadStudents();
  }, [loadSessions, loadStudents]);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(sessions.length / pageSize)),
    [sessions.length, pageSize]
  );

  const paginatedSessions = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return sessions.slice(startIndex, startIndex + pageSize);
  }, [sessions, currentPage, pageSize]);

  useEffect(() => {
    setCurrentPage((previousPage) => Math.min(previousPage, totalPages));
  }, [totalPages]);

  const handleInputChange = (field: keyof StudentSessionFormState, value: string) => {
    setFormData((prevState) => ({
      ...prevState,
      [field]:
        field === 'studentId' ? Number(value) : field === 'isActive' ? value === 'true' : value,
    }));
  };

  const resetForm = () => {
    setFormData(() => ({
      ...initialFormState,
      studentId: students[0]?.studentId ?? 0,
    }));
    setEditingId(null);
    setEditingCreatedBy('system-user');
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

    if (!formData.studentId) {
      setErrorMessage('Please select a student.');
      setIsSaving(false);
      return;
    }

    const username = session?.user.username ?? 'system-user';

    try {
      const isEditing = editingId !== null;

      if (isEditing) {
        const payload: StudentSessionUpdatePayload = {
          sessionId: editingId,
          studentId: formData.studentId,
          googleDriveLink: formData.googleDriveLink.trim(),
          googleMeetingLink: formData.googleMeetingLink.trim(),
          remarks: formData.remarks.trim(),
          isActive: formData.isActive,
          createdBy: editingCreatedBy,
          modifiedBy: username,
        };
        await putRequest<StudentSession | null, StudentSessionUpdatePayload>(
          API_ENDPOINTS.STUDENT_SESSION.BY_ID(editingId),
          payload,
          { headers: authHeaders }
        );
      } else {
        const payload: StudentSessionCreatePayload = {
          studentId: formData.studentId,
          googleDriveLink: formData.googleDriveLink.trim(),
          googleMeetingLink: formData.googleMeetingLink.trim(),
          remarks: formData.remarks.trim(),
          isActive: formData.isActive,
          createdBy: username,
          modifiedBy: username,
        };
        await postRequest<StudentSession | null, StudentSessionCreatePayload>(
          API_ENDPOINTS.STUDENT_SESSION.BASE,
          payload,
          { headers: authHeaders }
        );
      }

      resetForm();
      setIsFormOpen(false);
      setSuccessMessage(isEditing ? 'Student session updated successfully.' : 'Student session created successfully.');
      await loadSessions();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to save student session.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = async (studentSession: StudentSession) => {
    setErrorMessage('');

    try {
      const details = await getRequest<StudentSession>(
        API_ENDPOINTS.STUDENT_SESSION.BY_ID(studentSession.sessionId),
        {
          headers: authHeaders,
        }
      );
      setEditingId(details.sessionId);
      setEditingCreatedBy(details.createdBy ?? 'system-user');
      setFormData({
        studentId: details.studentId,
        googleDriveLink: details.googleDriveLink,
        googleMeetingLink: details.googleMeetingLink,
        remarks: details.remarks,
        isActive: details.isActive,
      });
      setIsFormOpen(true);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load student session.');
    }
  };

  const handleDelete = async (id: number) => {
    setErrorMessage('');
    setSuccessMessage('');

    if (!window.confirm('Are you sure you want to delete this student session?')) {
      return;
    }

    try {
      await deleteRequest<void>(API_ENDPOINTS.STUDENT_SESSION.BY_ID(id), {
        headers: authHeaders,
      });
      setSessions((prevState) => prevState.filter((item) => item.sessionId !== id));
      if (editingId === id) {
        closeForm();
      }
      setSuccessMessage('Student session deleted successfully.');
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to delete student session.');
    }
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) {
      return;
    }
    setCurrentPage(page);
  };

  return (
    <StudentSessionPresenter
      sessions={paginatedSessions}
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
      totalSessions={sessions.length}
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
