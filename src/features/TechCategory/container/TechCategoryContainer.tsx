import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { API_ENDPOINTS } from '../../../serviceconfigs/ApiEndpoints';
import { deleteRequest, getRequest, postRequest, putRequest } from '../../../serviceconfigs/AxiosAPI';
import { useAuth } from '../../login/context/AuthProvider';
import { TechCategoryPresenter } from '../presenter/TechCategoryPresenter';
import type {
  TechCategory,
  TechCategoryCreatePayload,
  TechCategoryFormState,
  TechCategoryUpdatePayload,
} from '../types/TechCategoryTypes';

const initialFormState: TechCategoryFormState = {
  categoryName: '',
  description: '',
};

export const TechCategoryContainer = () => {
  const { session } = useAuth();
  const [categories, setCategories] = useState<TechCategory[]>([]);
  const [formData, setFormData] = useState<TechCategoryFormState>(initialFormState);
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
      const response = await getRequest<TechCategory[]>(API_ENDPOINTS.TECH_CATEGORY.BASE, {
        headers: authHeaders,
      });
      setCategories(response);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load tech categories.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadCategories();
  }, []);

  const handleInputChange = (field: keyof TechCategoryFormState, value: string) => {
    setFormData((prevState) => ({
      ...prevState,
      [field]: value,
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
        const updatePayload: TechCategoryUpdatePayload = {
          categoryName: formData.categoryName.trim(),
          description: formData.description.trim(),
        };

        await putRequest<void, TechCategoryUpdatePayload>(
          API_ENDPOINTS.TECH_CATEGORY.BY_ID(editingId),
          updatePayload,
          { headers: authHeaders }
        );
      } else {
        const createPayload: TechCategoryCreatePayload = {
          categoryName: formData.categoryName.trim(),
          description: formData.description.trim(),
        };

        await postRequest<void, TechCategoryCreatePayload>(API_ENDPOINTS.TECH_CATEGORY.BASE, createPayload, {
          headers: authHeaders,
        });
      }

      resetForm();
      await loadCategories();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to save tech category.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = async (category: TechCategory) => {
    setErrorMessage('');

    try {
      const details = await getRequest<TechCategory>(API_ENDPOINTS.TECH_CATEGORY.BY_ID(category.categoryId), {
        headers: authHeaders,
      });

      setEditingId(details.categoryId);
      setFormData({
        categoryName: details.categoryName,
        description: details.description,
      });
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load tech category.');
    }
  };

  const handleDelete = async (id: number) => {
    setErrorMessage('');

    try {
      await deleteRequest<void>(API_ENDPOINTS.TECH_CATEGORY.BY_ID(id), {
        headers: authHeaders,
      });

      setCategories((prevState) => prevState.filter((item) => item.categoryId !== id));
      if (editingId === id) {
        resetForm();
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to delete tech category.');
    }
  };

  return (
    <TechCategoryPresenter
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
