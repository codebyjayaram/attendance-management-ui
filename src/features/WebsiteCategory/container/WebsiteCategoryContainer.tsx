import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { API_ENDPOINTS } from '../../../serviceconfigs/ApiEndpoints';
import { deleteRequest, getRequest, postRequest, putRequest } from '../../../serviceconfigs/AxiosAPI';
import { useAuth } from '../../login/context/AuthProvider';
import { WebsiteCategoryPresenter } from '../presenter/WebsiteCategoryPresenter';
import type {
  WebsiteCategory,
  WebsiteCategoryCreatePayload,
  WebsiteCategoryFormState,
  WebsiteCategoryUpdatePayload,
} from '../types/WebsiteCategoryTypes';

const initialFormState: WebsiteCategoryFormState = {
  categoryName: '',
  description: '',
  isActive: true,
};

export const WebsiteCategoryContainer = () => {
  const { session } = useAuth();
  const [categories, setCategories] = useState<WebsiteCategory[]>([]);
  const [formData, setFormData] = useState<WebsiteCategoryFormState>(initialFormState);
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
      const response = await getRequest<WebsiteCategory[]>(API_ENDPOINTS.WEBSITE_CATEGORY.BASE, {
        headers: authHeaders,
      });
      setCategories(response);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load website categories.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadCategories();
  }, []);

  const handleInputChange = (field: keyof WebsiteCategoryFormState, value: string) => {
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
        const updatePayload: WebsiteCategoryUpdatePayload = {
          categoryName: formData.categoryName.trim(),
          description: formData.description.trim(),
          isActive: formData.isActive,
          createdBy: session?.user.username ?? 'system-user',
        };

        await putRequest<WebsiteCategory | null, WebsiteCategoryUpdatePayload>(
          API_ENDPOINTS.WEBSITE_CATEGORY.BY_ID(editingId),
          updatePayload,
          { headers: authHeaders }
        );
      } else {
        const createPayload: WebsiteCategoryCreatePayload = {
          categoryName: formData.categoryName.trim(),
          description: formData.description.trim(),
          isActive: formData.isActive,
          createdBy: session?.user.username ?? 'system-user',
        };

        await postRequest<WebsiteCategory | null, WebsiteCategoryCreatePayload>(
          API_ENDPOINTS.WEBSITE_CATEGORY.BASE,
          createPayload,
          { headers: authHeaders }
        );
      }

      resetForm();
      await loadCategories();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to save website category.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = async (category: WebsiteCategory) => {
    setErrorMessage('');

    try {
      const details = await getRequest<WebsiteCategory>(API_ENDPOINTS.WEBSITE_CATEGORY.BY_ID(category.id), {
        headers: authHeaders,
      });

      setEditingId(details.id);
      setFormData({
        categoryName: details.categoryName,
        description: details.description,
        isActive: details.isActive,
      });
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load website category.');
    }
  };

  const handleDelete = async (id: number) => {
    setErrorMessage('');

    try {
      await deleteRequest<void>(API_ENDPOINTS.WEBSITE_CATEGORY.BY_ID(id), {
        headers: authHeaders,
      });

      setCategories((prevState) => prevState.filter((item) => item.id !== id));
      if (editingId === id) {
        resetForm();
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to delete website category.');
    }
  };

  return (
    <WebsiteCategoryPresenter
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
