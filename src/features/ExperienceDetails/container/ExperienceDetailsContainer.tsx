import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { API_ENDPOINTS } from '../../../serviceconfigs/ApiEndpoints';
import { deleteRequest, getRequest, postRequest, putRequest } from '../../../serviceconfigs/AxiosAPI';
import { useAuth } from '../../login/context/AuthProvider';
import type { ProjectMaster } from '../../ProjectMaster/types/ProjectMasterTypes';
import type { TechCategory } from '../../TechCategory/types/TechCategoryTypes';
import { ExperienceDetailsPresenter } from '../presenter/ExperienceDetailsPresenter';
import type {
  ExperienceDetails,
  ExperienceDetailsFormState,
  ExperienceDetailsPayload,
} from '../types/ExperienceDetailsTypes';

const initialFormState: ExperienceDetailsFormState = {
  categoryId: 0,
  projectId: 0,
  title: '',
  details: '',
  realTimeAnalogy: '',
  flowExplanation: '',
  toolsUsed: '',
  documents: '',
  referenceLink: '',
  remarks: '',
};

export const ExperienceDetailsContainer = () => {
  const { session } = useAuth();
  const [experiences, setExperiences] = useState<ExperienceDetails[]>([]);
  const [categories, setCategories] = useState<TechCategory[]>([]);
  const [projects, setProjects] = useState<ProjectMaster[]>([]);
  const [formData, setFormData] = useState<ExperienceDetailsFormState>(initialFormState);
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

  const loadExperiences = async () => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      const response = await getRequest<ExperienceDetails[]>(API_ENDPOINTS.EXPERIENCE_DETAILS.BASE, {
        headers: authHeaders,
      });
      setExperiences(response);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load experience details.');
    } finally {
      setIsLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const response = await getRequest<TechCategory[]>(API_ENDPOINTS.TECH_CATEGORY.BASE, {
        headers: authHeaders,
      });
      setCategories(response);
      setFormData((prevState) =>
        prevState.categoryId || response.length === 0
          ? prevState
          : { ...prevState, categoryId: response[0].categoryId }
      );
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load categories.');
    }
  };

  const loadProjects = async () => {
    try {
      const response = await getRequest<ProjectMaster[]>(API_ENDPOINTS.PROJECT_MASTER.BASE, {
        headers: authHeaders,
      });
      setProjects(response);
      setFormData((prevState) =>
        prevState.projectId || response.length === 0
          ? prevState
          : { ...prevState, projectId: response[0].projectId }
      );
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load projects.');
    }
  };

  useEffect(() => {
    void loadExperiences();
    void loadCategories();
    void loadProjects();
  }, []);

  const normalizedCategories = useMemo(
    () => categories.map((category) => ({ id: category.categoryId, name: category.categoryName })),
    [categories]
  );

  const normalizedProjects = useMemo(
    () => projects.map((project) => ({ id: project.projectId, name: project.projectName })),
    [projects]
  );

  const handleInputChange = (field: keyof ExperienceDetailsFormState, value: string) => {
    setFormData((prevState) => ({
      ...prevState,
      [field]: field === 'categoryId' || field === 'projectId' ? Number(value) : value,
    }));
  };

  const resetForm = () => {
    setFormData((prevState) => ({
      ...initialFormState,
      categoryId: prevState.categoryId,
      projectId: prevState.projectId,
    }));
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

    if (!formData.projectId) {
      setErrorMessage('Please select a project.');
      setIsSaving(false);
      return;
    }

    const payload: ExperienceDetailsPayload = {
      categoryId: Number(formData.categoryId),
      projectId: Number(formData.projectId),
      title: formData.title.trim(),
      details: formData.details.trim(),
      realTimeAnalogy: formData.realTimeAnalogy.trim(),
      flowExplanation: formData.flowExplanation.trim(),
      toolsUsed: formData.toolsUsed.trim(),
      documents: formData.documents.trim(),
      referenceLink: formData.referenceLink.trim(),
      remarks: formData.remarks.trim(),
    };

    try {
      if (editingId) {
        await putRequest<ExperienceDetails | null, ExperienceDetailsPayload>(
          API_ENDPOINTS.EXPERIENCE_DETAILS.BY_ID(editingId),
          payload,
          { headers: authHeaders }
        );
      } else {
        await postRequest<ExperienceDetails | null, ExperienceDetailsPayload>(
          API_ENDPOINTS.EXPERIENCE_DETAILS.BASE,
          payload,
          { headers: authHeaders }
        );
      }

      resetForm();
      await loadExperiences();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to save experience details.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = async (experience: ExperienceDetails) => {
    setErrorMessage('');

    try {
      const details = await getRequest<ExperienceDetails>(
        API_ENDPOINTS.EXPERIENCE_DETAILS.BY_ID(experience.experienceId),
        { headers: authHeaders }
      );

      setEditingId(details.experienceId);
      setFormData({
        categoryId: details.categoryId ?? 0,
        projectId: details.projectId ?? 0,
        title: details.title ?? '',
        details: details.details ?? '',
        realTimeAnalogy: details.realTimeAnalogy ?? '',
        flowExplanation: details.flowExplanation ?? '',
        toolsUsed: details.toolsUsed ?? '',
        documents: details.documents ?? '',
        referenceLink: details.referenceLink ?? '',
        remarks: details.remarks ?? '',
      });
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load experience details.');
    }
  };

  const handleDelete = async (experienceId: number) => {
    setErrorMessage('');

    try {
      await deleteRequest<void>(API_ENDPOINTS.EXPERIENCE_DETAILS.BY_ID(experienceId), {
        headers: authHeaders,
      });

      setExperiences((prevState) => prevState.filter((item) => item.experienceId !== experienceId));
      if (editingId === experienceId) {
        resetForm();
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to delete experience details.');
    }
  };

  return (
    <ExperienceDetailsPresenter
      experiences={experiences}
      categories={normalizedCategories}
      projects={normalizedProjects}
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

