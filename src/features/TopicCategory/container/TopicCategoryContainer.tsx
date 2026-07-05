import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { API_ENDPOINTS } from '../../../serviceconfigs/ApiEndpoints';
import { deleteRequest, getRequest, postRequest, putRequest } from '../../../serviceconfigs/AxiosAPI';
import { useAuth } from '../../login/context/AuthProvider';
import { TopicCategoryPresenter } from '../presenter/TopicCategoryPresenter';
import type {
  TopicCategory,
  TopicCategoryCreatePayload,
  TopicCategoryFormState,
  TopicCategoryUpdatePayload,
} from '../types/TopicCategoryTypes';

const initialFormState: TopicCategoryFormState = {
  categoryName: '',
  description: '',
  isActive: true,
};

export const TopicCategoryContainer = () => {
  const { session } = useAuth();
  const [categories, setCategories] = useState<TopicCategory[]>([]);
  const [formData, setFormData] = useState<TopicCategoryFormState>(initialFormState);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [editingId, setEditingId] = useState<number | null>(null);

  const authHeaders = useMemo(
    () =>
      session
        ? {
            Authorization: `${session.tokenType} ${session.accessToken}`,
          }
        : undefined,
    [session]
  );

  const loadCategories = async () => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      const response = await getRequest<TopicCategory[]>(API_ENDPOINTS.TOPIC_CATEGORY.BASE, {
        headers: authHeaders,
      });
      setCategories(response);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load topic categories.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadCategories();
  }, []);

  const handleInputChange = (field: keyof TopicCategoryFormState, value: string) => {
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
      if (editingId) {
        const updatePayload: TopicCategoryUpdatePayload = {
          categoryName: formData.categoryName.trim(),
          description: formData.description.trim(),
          isActive: formData.isActive,
          updatedBy: session?.user.username ?? 'system-user',
        };

        await putRequest<TopicCategory | null, TopicCategoryUpdatePayload>(
          API_ENDPOINTS.TOPIC_CATEGORY.BY_ID(editingId),
          updatePayload,
          { headers: authHeaders }
        );
      } else {
        const createPayload: TopicCategoryCreatePayload = {
          categoryName: formData.categoryName.trim(),
          description: formData.description.trim(),
          isActive: formData.isActive,
          createdBy: session?.user.username ?? 'system-user',
          updatedBy: session?.user.username ?? 'system-user',
        };

        await postRequest<TopicCategory | null, TopicCategoryCreatePayload>(
          API_ENDPOINTS.TOPIC_CATEGORY.BASE,
          createPayload,
          { headers: authHeaders }
        );
      }

      resetForm();
      await loadCategories();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to save topic category.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = async (category: TopicCategory) => {
    setErrorMessage('');

    try {
      const details = await getRequest<TopicCategory>(API_ENDPOINTS.TOPIC_CATEGORY.BY_ID(category.id), {
        headers: authHeaders,
      });

      setEditingId(details.id);
      setFormData({
        categoryName: details.categoryName,
        description: details.description,
        isActive: details.isActive,
      });
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load topic category.');
    }
  };

  const handleDelete = async (id: number) => {
    setErrorMessage('');

    try {
      await deleteRequest<void>(API_ENDPOINTS.TOPIC_CATEGORY.BY_ID(id), {
        headers: authHeaders,
      });

      setCategories((prevState) => prevState.filter((item) => item.id !== id));
      if (editingId === id) {
        resetForm();
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to delete topic category.');
    }
  };

  return (
    <TopicCategoryPresenter
      categories={categories}
      formData={formData}
      isLoading={isLoading}
      isSaving={isSaving}
      errorMessage={errorMessage}
      editingId={editingId}
      onInputChange={handleInputChange}
      onSubmit={handleSubmit}
      onEdit={handleEdit}
      onDelete={handleDelete}
      onCancelEdit={resetForm}
    />
  );
};
