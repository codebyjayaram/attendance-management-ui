import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { API_ENDPOINTS } from '../../../serviceconfigs/ApiEndpoints';
import { deleteRequest, getRequest, postRequest, putRequest } from '../../../serviceconfigs/AxiosAPI';
import { useAuth } from '../../login/context/AuthProvider';
import { CoursePresenter } from '../presenter/CoursePresenter';
import type {
  Course,
  CourseFormState,
  CreateCoursePayload,
  UpdateCoursePayload,
} from '../types/CourseTypes';

const initialFormState: CourseFormState = {
  courseName: '',
  courseDurationDays: 0,
  courseFee: 0,
  isActive: true,
};

export const CourseContainer = () => {
  const { session } = useAuth();
  const pageSize = 10;
  const [courses, setCourses] = useState<Course[]>([]);
  const [formData, setFormData] = useState<CourseFormState>(initialFormState);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingCreatedBy, setEditingCreatedBy] = useState<string>('system-user');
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

  const loadCourses = async () => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      const response = await getRequest<Course[]>(API_ENDPOINTS.COURSE.BASE, {
        headers: authHeaders,
      });
      setCourses(response);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load courses.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadCourses();
  }, []);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(courses.length / pageSize)),
    [courses.length, pageSize]
  );

  const paginatedCourses = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return courses.slice(startIndex, startIndex + pageSize);
  }, [courses, currentPage, pageSize]);

  useEffect(() => {
    setCurrentPage((previousPage) => Math.min(previousPage, totalPages));
  }, [totalPages]);

  const handleInputChange = (field: keyof CourseFormState, value: string) => {
    setFormData((prevState) => {
      if (field === 'courseDurationDays') {
        return { ...prevState, courseDurationDays: Number(value) };
      }

      if (field === 'courseFee') {
        return { ...prevState, courseFee: Number(value) };
      }

      if (field === 'isActive') {
        return { ...prevState, isActive: value === 'true' };
      }

      return { ...prevState, [field]: value };
    });
  };

  const resetForm = () => {
    setFormData(initialFormState);
    setEditingId(null);
    setEditingCreatedBy('system-user');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);
    setErrorMessage('');

    const userName = session?.user.username ?? 'system-user';

    try {
      if (editingId) {
        const payload: UpdateCoursePayload = {
          courseId: editingId,
          courseName: formData.courseName.trim(),
          courseDurationDays: Number(formData.courseDurationDays),
          courseFee: Number(formData.courseFee),
          isActive: formData.isActive,
          createdBy: editingCreatedBy,
          modifiedBy: userName,
        };
        await putRequest<Course | null, UpdateCoursePayload>(
          API_ENDPOINTS.COURSE.BY_ID(editingId),
          payload,
          { headers: authHeaders }
        );
      } else {
        const payload: CreateCoursePayload = {
          courseName: formData.courseName.trim(),
          courseDurationDays: Number(formData.courseDurationDays),
          courseFee: Number(formData.courseFee),
          isActive: formData.isActive,
          createdBy: userName,
          modifiedBy: userName,
        };
        await postRequest<Course | null, CreateCoursePayload>(API_ENDPOINTS.COURSE.BASE, payload, {
          headers: authHeaders,
        });
      }

      resetForm();
      await loadCourses();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to save course.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = async (course: Course) => {
    setErrorMessage('');

    try {
      const details = await getRequest<Course>(API_ENDPOINTS.COURSE.BY_ID(course.courseId), {
        headers: authHeaders,
      });
      setEditingId(details.courseId);
      setEditingCreatedBy(details.createdBy ?? 'system-user');
      setFormData({
        courseName: details.courseName,
        courseDurationDays: details.courseDurationDays,
        courseFee: details.courseFee,
        isActive: details.isActive,
      });
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load course details.');
    }
  };

  const handleDelete = async (id: number) => {
    setErrorMessage('');
    try {
      await deleteRequest<void>(API_ENDPOINTS.COURSE.BY_ID(id), {
        headers: authHeaders,
      });
      setCourses((prevState) => prevState.filter((item) => item.courseId !== id));
      if (editingId === id) {
        resetForm();
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to delete course.');
    }
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) {
      return;
    }
    setCurrentPage(page);
  };

  return (
    <CoursePresenter
      courses={paginatedCourses}
      formData={formData}
      isLoading={isLoading}
      isSaving={isSaving}
      errorMessage={errorMessage}
      editingId={editingId}
      currentPage={currentPage}
      totalPages={totalPages}
      totalCourses={courses.length}
      onInputChange={handleInputChange}
      onSubmit={handleSubmit}
      onEdit={handleEdit}
      onDelete={handleDelete}
      onCancelEdit={resetForm}
      onPageChange={handlePageChange}
    />
  );
};
