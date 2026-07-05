import type { ExperienceDetailsPresenterProps } from '../types/ExperienceDetailsTypes';
import '../styles/ExperienceDetails.css';

export const ExperienceDetailsPresenter = ({
  experiences,
  categories,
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
}: ExperienceDetailsPresenterProps) => {
  return (
    <main className="experience-details-page">
      <section className="experience-details-header">
        <h1>Experience Details</h1>
        <p>Manage experience notes, analogies, and references for projects.</p>
      </section>

      <section className="experience-details-form-card">
        <h2>{editingId ? 'Edit Experience' : 'Add Experience'}</h2>
        <form onSubmit={onSubmit} className="experience-details-form">
          <select
            value={formData.categoryId || ''}
            onChange={(event) => onInputChange('categoryId', event.target.value)}
            required
          >
            <option value="" disabled>
              Select Category
            </option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          <select
            value={formData.projectId || ''}
            onChange={(event) => onInputChange('projectId', event.target.value)}
            required
          >
            <option value="" disabled>
              Select Project
            </option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Title"
            value={formData.title}
            onChange={(event) => onInputChange('title', event.target.value)}
            required
          />

          <textarea
            placeholder="Details"
            value={formData.details}
            onChange={(event) => onInputChange('details', event.target.value)}
            rows={3}
            required
          />

          <textarea
            placeholder="Real-time analogy"
            value={formData.realTimeAnalogy}
            onChange={(event) => onInputChange('realTimeAnalogy', event.target.value)}
            rows={3}
          />

          <textarea
            placeholder="Flow explanation"
            value={formData.flowExplanation}
            onChange={(event) => onInputChange('flowExplanation', event.target.value)}
            rows={3}
          />

          <input
            type="text"
            placeholder="Tools used"
            value={formData.toolsUsed}
            onChange={(event) => onInputChange('toolsUsed', event.target.value)}
          />

          <input
            type="text"
            placeholder="Documents (comma separated)"
            value={formData.documents}
            onChange={(event) => onInputChange('documents', event.target.value)}
          />

          <input
            type="url"
            placeholder="Reference link"
            value={formData.referenceLink}
            onChange={(event) => onInputChange('referenceLink', event.target.value)}
          />

          <textarea
            placeholder="Remarks"
            value={formData.remarks}
            onChange={(event) => onInputChange('remarks', event.target.value)}
            rows={2}
          />

          <div className="experience-details-form__actions">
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

      {errorMessage ? <p className="experience-details-error">{errorMessage}</p> : null}

      <section className="experience-details-table-card">
        <h2>Experience List</h2>
        {isLoading ? (
          <p>Loading experience details...</p>
        ) : (
          <div className="experience-details-table-wrap">
            <table className="experience-details-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Project</th>
                  <th>Title</th>
                  <th>Tools Used</th>
                  <th>Reference</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {experiences.map((experience) => (
                  <tr key={experience.experienceId}>
                    <td>{experience.categoryName}</td>
                    <td>{experience.projectName}</td>
                    <td>{experience.title}</td>
                    <td>{experience.toolsUsed}</td>
                    <td>
                      {experience.referenceLink ? (
                        <a href={experience.referenceLink} target="_blank" rel="noreferrer">
                          Open
                        </a>
                      ) : (
                        '-'
                      )}
                    </td>
                    <td className="experience-details-table__actions">
                      <button type="button" onClick={() => onEdit(experience)}>
                        Edit
                      </button>
                      <button
                        type="button"
                        className="danger"
                        onClick={() => onDelete(experience.experienceId)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {experiences.length === 0 ? (
                  <tr>
                    <td colSpan={6}>No experience details found.</td>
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

