import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { API_ENDPOINTS } from '../../../serviceconfigs/ApiEndpoints';
import { deleteRequest, getRequest, postRequest, putRequest } from '../../../serviceconfigs/AxiosAPI';
import { useAuth } from '../../login/context/AuthProvider';
import { WebsiteLinkPresenter } from '../presenter/WebsiteLinkPresenter';
import type {
  WebsiteLink,
  WebsiteLinkCategory,
  WebsiteLinkCreatePayload,
  WebsiteLinkFormState,
  WebsiteLinkUpdatePayload,
} from '../types/WebsiteLinkTypes';

const initialFormState: WebsiteLinkFormState = {
  websiteLink: '',
  description: '',
  remarks: '',
  isActive: true,
  categoryId: 0,
};

export const WebsiteLinkContainer = () => {
  const { session } = useAuth();
  const [links, setLinks] = useState<WebsiteLink[]>([]);
  const [categories, setCategories] = useState<WebsiteLinkCategory[]>([]);
  const [formData, setFormData] = useState<WebsiteLinkFormState>(initialFormState);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');

  const authHeaders = useMemo(
    () =>
      session
        ? {
            Authorization: `${session.tokenType} ${session.accessToken}`,
          }
        : undefined,
    [session]
  );

  const loadLinks = async () => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      const response = await getRequest<WebsiteLink[]>(API_ENDPOINTS.WEBSITE_LINK.BASE, {
        headers: authHeaders,
      });
      setLinks(response);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load website links.');
    } finally {
      setIsLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const response = await getRequest<WebsiteLinkCategory[]>(API_ENDPOINTS.WEBSITE_CATEGORY.BASE, {
        headers: authHeaders,
      });
      setCategories(response);
      setFormData((prevState) =>
        prevState.categoryId || response.length === 0
          ? prevState
          : { ...prevState, categoryId: response[0].id }
      );
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load website categories.');
    }
  };

  useEffect(() => {
    void loadLinks();
    void loadCategories();
  }, []);

  const handleInputChange = (field: keyof WebsiteLinkFormState, value: string) => {
    setFormData((prevState) => ({
      ...prevState,
      [field]:
        field === 'categoryId'
          ? Number(value)
          : field === 'isActive'
            ? value === 'true'
            : value,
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

    if (!formData.categoryId) {
      setErrorMessage('Please select a category.');
      setIsSaving(false);
      return;
    }

    try {
      if (editingId) {
        const updatePayload: WebsiteLinkUpdatePayload = {
          websiteLink: formData.websiteLink.trim(),
          description: formData.description.trim(),
          remarks: formData.remarks.trim(),
          isActive: formData.isActive,
          categoryId: Number(formData.categoryId),
          modifiedBy: session?.user.username ?? 'system-user',
        };

        await putRequest<WebsiteLink | null, WebsiteLinkUpdatePayload>(
          API_ENDPOINTS.WEBSITE_LINK.BY_ID(editingId),
          updatePayload,
          { headers: authHeaders }
        );
      } else {
        const createPayload: WebsiteLinkCreatePayload = {
          websiteLink: formData.websiteLink.trim(),
          description: formData.description.trim(),
          remarks: formData.remarks.trim(),
          isActive: formData.isActive,
          categoryId: Number(formData.categoryId),
          createdBy: session?.user.username ?? 'system-user',
        };

        await postRequest<WebsiteLink | null, WebsiteLinkCreatePayload>(
          API_ENDPOINTS.WEBSITE_LINK.BASE,
          createPayload,
          { headers: authHeaders }
        );
      }

      resetForm();
      await loadLinks();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to save website link.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = async (link: WebsiteLink) => {
    setErrorMessage('');
    try {
      const details = await getRequest<WebsiteLink>(API_ENDPOINTS.WEBSITE_LINK.BY_ID(link.id), {
        headers: authHeaders,
      });

      setEditingId(details.id);
      setFormData({
        websiteLink: details.websiteLink,
        description: details.description,
        remarks: details.remarks,
        isActive: details.isActive,
        categoryId: details.categoryId,
      });
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load website link.');
    }
  };

  const handleDelete = async (id: number) => {
    setErrorMessage('');
    try {
      await deleteRequest<void>(API_ENDPOINTS.WEBSITE_LINK.BY_ID(id), { headers: authHeaders });
      setLinks((prevState) => prevState.filter((item) => item.id !== id));
      if (editingId === id) {
        resetForm();
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to delete website link.');
    }
  };

  const filteredLinks = useMemo(
    () =>
      selectedCategoryFilter === 'all'
        ? links
        : links.filter((link) => String(link.categoryId) === selectedCategoryFilter),
    [links, selectedCategoryFilter]
  );

  const handleCategoryFilterChange = (value: string) => {
    setSelectedCategoryFilter(value);
  };

  return (
    <WebsiteLinkPresenter
      links={filteredLinks}
      categories={categories}
      formData={formData}
      isLoading={isLoading}
      isSaving={isSaving}
      errorMessage={errorMessage}
      editingId={editingId}
      selectedCategoryFilter={selectedCategoryFilter}
      onInputChange={handleInputChange}
      onCategoryFilterChange={handleCategoryFilterChange}
      onSubmit={handleSubmit}
      onEdit={handleEdit}
      onDelete={handleDelete}
      onCancelEdit={resetForm}
    />
  );
};
