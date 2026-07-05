import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { API_ENDPOINTS } from '../../../serviceconfigs/ApiEndpoints';
import { deleteRequest, getRequest, postRequest, putRequest } from '../../../serviceconfigs/AxiosAPI';
import { useAuth } from '../../login/context/AuthProvider';
import { ProjectMasterPresenter } from '../presenter/ProjectMasterPresenter';
import type {
  ProjectMaster,
  ProjectMasterCreatePayload,
  ProjectMasterFormState,
  ProjectMasterUpdatePayload,
} from '../types/ProjectMasterTypes';

const initialFormState: ProjectMasterFormState = {
  projectName: '',
  description: '',
  startDate: '',
  endDate: '',
};

export const ProjectMasterContainer = () => {
  const { session } = useAuth();
  const [projects, setProjects] = useState<ProjectMaster[]>([]);
  const [formData, setFormData] = useState<ProjectMasterFormState>(initialFormState);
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

  const loadProjects = async () => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      const response = await getRequest<ProjectMaster[]>(API_ENDPOINTS.PROJECT_MASTER.BASE, {
        headers: authHeaders,
      });
      setProjects(response);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load projects.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadProjects();
  }, []);

  const handleInputChange = (field: keyof ProjectMasterFormState, value: string) => {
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

    const payloadBase = {
      projectName: formData.projectName.trim(),
      description: formData.description.trim(),
      startDate: formData.startDate,
      endDate: formData.endDate,
    };

    try {
      if (editingId) {
        const updatePayload: ProjectMasterUpdatePayload = payloadBase;
        await putRequest<ProjectMaster | null, ProjectMasterUpdatePayload>(
          API_ENDPOINTS.PROJECT_MASTER.BY_ID(editingId),
          updatePayload,
          { headers: authHeaders }
        );
      } else {
        const createPayload: ProjectMasterCreatePayload = payloadBase;
        await postRequest<ProjectMaster | null, ProjectMasterCreatePayload>(
          API_ENDPOINTS.PROJECT_MASTER.BASE,
          createPayload,
          { headers: authHeaders }
        );
      }

      resetForm();
      await loadProjects();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to save project.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = async (project: ProjectMaster) => {
    setErrorMessage('');

    try {
      const details = await getRequest<ProjectMaster>(API_ENDPOINTS.PROJECT_MASTER.BY_ID(project.projectId), {
        headers: authHeaders,
      });

      setEditingId(details.projectId);
      setFormData({
        projectName: details.projectName ?? '',
        description: details.description ?? '',
        startDate: details.startDate ?? '',
        endDate: details.endDate ?? '',
      });
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load project.');
    }
  };

  const handleDelete = async (projectId: number) => {
    setErrorMessage('');

    try {
      await deleteRequest<void>(API_ENDPOINTS.PROJECT_MASTER.BY_ID(projectId), {
        headers: authHeaders,
      });

      setProjects((prevState) => prevState.filter((item) => item.projectId !== projectId));
      if (editingId === projectId) {
        resetForm();
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to delete project.');
    }
  };

  return (
    <ProjectMasterPresenter
      projects={projects}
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

