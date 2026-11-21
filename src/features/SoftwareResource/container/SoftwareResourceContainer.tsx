import { useCallback, useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { API_ENDPOINTS } from '../../../serviceconfigs/ApiEndpoints';
import { deleteRequest, getRequest, postRequest, putRequest } from '../../../serviceconfigs/AxiosAPI';
import { useAuth } from '../../login/context/AuthProvider';
import { SoftwareResourcePresenter } from '../presenter/SoftwareResourcePresenter';
import type {
  SoftwareResourceCategory,
  SoftwareResource,
  SoftwareResourceFormState,
  SoftwareResourcePayload,
} from '../types/SoftwareResourceTypes';

const initialFormState: SoftwareResourceFormState = {
  softwareName: '',
  version: '',
  categoryId: 0,
  downloadLink: '',
  referenceLink: '',
  description: '',
  isActive: true,
};

const sortResources = (items: SoftwareResource[]): SoftwareResource[] =>
  [...(items || [])].sort((a, b) => b.id - a.id);

export const SoftwareResourceContainer = () => {
  const { session } = useAuth();
  const pageSize = 10;
  const [resources, setResources] = useState<SoftwareResource[]>([]);
  const [categories, setCategories] = useState<SoftwareResourceCategory[]>([]);
  const [formData, setFormData] = useState<SoftwareResourceFormState>(initialFormState);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [successMessage, setSuccessMessage] = useState<string>('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');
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

  const loadResources = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      const response = await getRequest<SoftwareResource[]>(API_ENDPOINTS.SOFTWARE_RESOURCE.BASE, {
        headers: authHeaders,
      });
      setResources(sortResources(response));
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Failed to load software resources.'
      );
    } finally {
      setIsLoading(false);
    }
  }, [authHeaders]);

  const loadCategories = useCallback(async () => {
    try {
      const response = await getRequest<SoftwareResourceCategory[]>(API_ENDPOINTS.TOPIC_CATEGORY.BASE, {
        headers: authHeaders,
      });
      setCategories(response);
      setFormData((prevState) =>
        prevState.categoryId || response.length === 0
          ? prevState
          : { ...prevState, categoryId: response[0].id }
      );
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load topic categories.');
    }
  }, [authHeaders]);

  useEffect(() => {
    void loadResources();
    void loadCategories();
  }, [loadCategories, loadResources]);

  const filteredResources = useMemo(
    () =>
      selectedCategoryFilter === 'all'
        ? resources
        : resources.filter((resource) => resource.categoryName === selectedCategoryFilter),
    [resources, selectedCategoryFilter]
  );

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(filteredResources.length / pageSize)),
    [filteredResources.length, pageSize]
  );

  const paginatedResources = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredResources.slice(startIndex, startIndex + pageSize);
  }, [filteredResources, currentPage, pageSize]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategoryFilter]);

  useEffect(() => {
    setCurrentPage((previousPage) => Math.min(previousPage, totalPages));
  }, [totalPages]);

  const handleInputChange = (field: keyof SoftwareResourceFormState, value: string) => {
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
    setFormData({
      ...initialFormState,
      categoryId: categories[0]?.id ?? 0,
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

    if (!formData.categoryId) {
      setErrorMessage('Please select a category.');
      setIsSaving(false);
      return;
    }

    const payload: SoftwareResourcePayload = {
      softwareName: formData.softwareName.trim(),
      version: formData.version.trim(),
      downloadLink: formData.downloadLink.trim(),
      referenceLink: formData.referenceLink.trim(),
      categoryId: Number(formData.categoryId),
      description: formData.description.trim(),
      isActive: formData.isActive,
      createdBy: session?.user.username ?? 'system-user',
      updatedBy: session?.user.username ?? 'system-user',
    };

    try {
      const isEditing = editingId !== null;

      if (isEditing) {
        await putRequest<SoftwareResource | null, SoftwareResourcePayload>(
          API_ENDPOINTS.SOFTWARE_RESOURCE.BY_ID(editingId),
          payload,
          { headers: authHeaders }
        );
      } else {
        await postRequest<SoftwareResource | null, SoftwareResourcePayload>(
          API_ENDPOINTS.SOFTWARE_RESOURCE.BASE,
          payload,
          { headers: authHeaders }
        );
      }

      resetForm();
      setIsFormOpen(false);
      setSuccessMessage(
        isEditing ? 'Software resource updated successfully.' : 'Software resource created successfully.'
      );
      await loadResources();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to save software resource.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = async (resource: SoftwareResource) => {
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const details = await getRequest<SoftwareResource>(API_ENDPOINTS.SOFTWARE_RESOURCE.BY_ID(resource.id), {
        headers: authHeaders,
      });

      setEditingId(details.id);
      setFormData({
        softwareName: details.softwareName,
        version: details.version,
        categoryId: details.categoryId,
        downloadLink: details.downloadLink,
        referenceLink: details.referenceLink,
        description: details.description,
        isActive: details.isActive,
      });
      setIsFormOpen(true);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load software resource.');
    }
  };

  const handleDelete = async (id: number) => {
    setErrorMessage('');
    setSuccessMessage('');

    if (!window.confirm('Are you sure you want to delete this software resource?')) {
      return;
    }

    try {
      await deleteRequest<void>(API_ENDPOINTS.SOFTWARE_RESOURCE.BY_ID(id), {
        headers: authHeaders,
      });

      setResources((prevState) => prevState.filter((item) => item.id !== id));
      if (editingId === id) {
        closeForm();
      }
      setSuccessMessage('Software resource deleted successfully.');
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Failed to delete software resource.'
      );
    }
  };

  const handleCategoryFilterChange = (value: string) => {
    setSelectedCategoryFilter(value);
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) {
      return;
    }
    setCurrentPage(page);
  };

  return (
    <SoftwareResourcePresenter
      resources={paginatedResources}
      categories={categories}
      formData={formData}
      isLoading={isLoading}
      isSaving={isSaving}
      errorMessage={errorMessage}
      successMessage={successMessage}
      editingId={editingId}
      isFormOpen={isFormOpen}
      selectedCategoryFilter={selectedCategoryFilter}
      totalFilteredResources={filteredResources.length}
      currentPage={currentPage}
      totalPages={totalPages}
      onInputChange={handleInputChange}
      onCategoryFilterChange={handleCategoryFilterChange}
      onPageChange={handlePageChange}
      onSubmit={handleSubmit}
      onEdit={handleEdit}
      onDelete={handleDelete}
      onToggleForm={toggleForm}
      onCancelForm={closeForm}
    />
  );
};
