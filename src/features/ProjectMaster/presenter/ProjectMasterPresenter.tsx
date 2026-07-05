import type { ProjectMasterPresenterProps } from '../types/ProjectMasterTypes';
import '../styles/ProjectMaster.css';

export const ProjectMasterPresenter = ({
  projects,
  formData,
  isLoading,
  isSaving,
  errorMessage,
  editingId,
  onInputChange,
  onSubmit,
  onEdit,
  onDelete,
  onCancelEdit,
}: ProjectMasterPresenterProps) => {
  return (
    <main className="project-master-page">
      <section className="project-master-header">
        <h1>Project Master</h1>
        <p>Manage projects available across AMS modules.</p>
      </section>

      <section className="project-master-form-card">
        <h2>{editingId ? 'Edit Project' : 'Add Project'}</h2>
        <form onSubmit={onSubmit} className="project-master-form">
          <input
            type="text"
            placeholder="Project name"
            value={formData.projectName}
            onChange={(event) => onInputChange('projectName', event.target.value)}
            required
          />
          <textarea
            placeholder="Description"
            value={formData.description}
            onChange={(event) => onInputChange('description', event.target.value)}
            rows={3}
            required
          />
          <input
            type="date"
            value={formData.startDate}
            onChange={(event) => onInputChange('startDate', event.target.value)}
            required
          />
          <input
            type="date"
            value={formData.endDate}
            onChange={(event) => onInputChange('endDate', event.target.value)}
            required
          />
          <div className="project-master-form__actions">
            <button type="submit" disabled={isSaving}>
              {isSaving ? 'Saving...' : editingId ? 'Update' : 'Create'}
            </button>
            {editingId ? (
              <button type="button" className="secondary" onClick={onCancelEdit}>
                Cancel
              </button>
            ) : null}
          </div>
        </form>
      </section>

      {errorMessage ? <p className="project-master-error">{errorMessage}</p> : null}

      <section className="project-master-table-card">
        <h2>Project List</h2>
        {isLoading ? (
          <p>Loading projects...</p>
        ) : (
          <div className="project-master-table-wrap">
            <table className="project-master-table">
              <thead>
                <tr>
                  <th>Project Name</th>
                  <th>Description</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.projectId}>
                    <td>{project.projectName}</td>
                    <td>{project.description}</td>
                    <td>{project.startDate}</td>
                    <td>{project.endDate}</td>
                    <td className="project-master-table__actions">
                      <button type="button" onClick={() => onEdit(project)}>
                        Edit
                      </button>
                      <button
                        type="button"
                        className="danger"
                        onClick={() => onDelete(project.projectId)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {projects.length === 0 ? (
                  <tr>
                    <td colSpan={5}>No projects found.</td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
};

