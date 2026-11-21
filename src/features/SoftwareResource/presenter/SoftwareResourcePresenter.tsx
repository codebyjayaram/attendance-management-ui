import type { SoftwareResourcePresenterProps } from '../types/SoftwareResourceTypes';
import '../styles/SoftwareResource.css';

export const SoftwareResourcePresenter = ({
  resources,
  categories,
  formData,
  isLoading,
  isSaving,
  errorMessage,
  successMessage,
  editingId,
  isFormOpen,
  selectedCategoryFilter,
  totalFilteredResources,
  currentPage,
  totalPages,
  onInputChange,
  onCategoryFilterChange,
  onPageChange,
  onSubmit,
  onEdit,
  onDelete,
  onToggleForm,
  onCancelForm,
}: SoftwareResourcePresenterProps) => {
  return (
    <main className="software-resource-page">
      <section className="software-resource-header">
        <div>
          <h1>Software Resources</h1>
          <p>Manage software versions and reference materials for students.</p>
        </div>
        <button
          type="button"
          className="software-resource-toggle"
          onClick={onToggleForm}
          aria-expanded={isFormOpen}
        >
          {isFormOpen ? '- Close Form' : '+ Add Software Resource'}
        </button>
      </section>

      {isFormOpen ? (
        <section className="software-resource-form-card" aria-labelledby="software-resource-form-title">
          <h2 id="software-resource-form-title">
            {editingId ? 'Edit Software Resource' : 'Add Software Resource'}
          </h2>
          <form onSubmit={onSubmit} className="software-resource-form">
            <div className="software-resource-form__field">
              <label htmlFor="software-resource-name">Software Name</label>
              <input
                id="software-resource-name"
                type="text"
                placeholder="For example: Visual Studio Code"
                value={formData.softwareName}
                onChange={(event) => onInputChange('softwareName', event.target.value)}
                required
              />
            </div>

            <div className="software-resource-form__field">
              <label htmlFor="software-resource-version">Version</label>
              <input
                id="software-resource-version"
                type="text"
                placeholder="For example: 1.96"
                value={formData.version}
                onChange={(event) => onInputChange('version', event.target.value)}
                required
              />
            </div>

            <div className="software-resource-form__field">
              <label htmlFor="software-resource-category">Category</label>
              <select
                id="software-resource-category"
                value={formData.categoryId || ''}
                onChange={(event) => onInputChange('categoryId', event.target.value)}
                required
              >
                <option value="" disabled>
                  Select a category
                </option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.categoryName}
                  </option>
                ))}
              </select>
            </div>

            <div className="software-resource-form__field">
              <label htmlFor="software-resource-download-link">Download Link</label>
              <input
                id="software-resource-download-link"
                type="url"
                placeholder="https://..."
                value={formData.downloadLink}
                onChange={(event) => onInputChange('downloadLink', event.target.value)}
                required
              />
            </div>

            <div className="software-resource-form__field">
              <label htmlFor="software-resource-reference-link">Reference Link</label>
              <input
                id="software-resource-reference-link"
                type="url"
                placeholder="https://..."
                value={formData.referenceLink}
                onChange={(event) => onInputChange('referenceLink', event.target.value)}
                required
              />
            </div>

            <div className="software-resource-form__field software-resource-form__field--full">
              <label htmlFor="software-resource-description">Description</label>
              <textarea
                id="software-resource-description"
                placeholder="Add any relevant details"
                value={formData.description}
                onChange={(event) => onInputChange('description', event.target.value)}
                rows={3}
              />
            </div>

            <label className="software-resource-form__checkbox">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(event) => onInputChange('isActive', String(event.target.checked))}
              />
              <span>Active Status</span>
            </label>

            <div className="software-resource-form__actions">
              <button type="submit" className="software-resource-button" disabled={isSaving}>
                {isSaving ? 'Saving...' : editingId ? 'Update Resource' : 'Create Resource'}
              </button>
              <button
                type="button"
                className="software-resource-button secondary"
                onClick={onCancelForm}
              >
                Cancel
              </button>
            </div>
          </form>
        </section>
      ) : null}

      {errorMessage ? (
        <p className="software-resource-error" role="alert">
          {errorMessage}
        </p>
      ) : null}
      {successMessage ? (
        <p className="software-resource-success" role="status">
          {successMessage}
        </p>
      ) : null}

      <section className="software-resource-table-card">
        <div className="software-resource-table-card__header">
          <div>
            <h2>Software Resource List</h2>
            <p>
              {totalFilteredResources}{' '}
              {totalFilteredResources === 1 ? 'resource' : 'resources'} shown
            </p>
          </div>
          <div className="software-resource-table__controls">
            <label htmlFor="software-resource-category-filter">Category</label>
            <select
              id="software-resource-category-filter"
              value={selectedCategoryFilter}
              onChange={(event) => onCategoryFilterChange(event.target.value)}
            >
              <option value="all">All Categories</option>
              {categories.map((category) => (
                <option key={category.id} value={category.categoryName}>
                  {category.categoryName}
                </option>
              ))}
            </select>
          </div>
        </div>
        {isLoading ? (
          <p className="software-resource-table-card__message">Loading resources...</p>
        ) : (
          <>
            <div className="software-resource-table-wrap">
              <table className="software-resource-table">
                <thead>
                  <tr>
                    <th>Software Name</th>
                    <th>Version</th>
                    <th>Category Name</th>
                    <th>Download Link</th>
                    <th>Reference Link</th>
                    <th>Description</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {resources.map((resource) => (
                    <tr key={resource.id}>
                      <td>{resource.softwareName}</td>
                      <td>{resource.version}</td>
                      <td>{resource.categoryName}</td>
                      <td>
                        <a href={resource.downloadLink} target="_blank" rel="noreferrer">
                          Open Download <span aria-hidden="true">&#8599;</span>
                        </a>
                      </td>
                      <td>
                        <a href={resource.referenceLink} target="_blank" rel="noreferrer">
                          Open Reference <span aria-hidden="true">&#8599;</span>
                        </a>
                      </td>
                      <td className="software-resource-table__description">
                        {resource.description || '--'}
                      </td>
                      <td>
                        <span
                          className={
                            resource.isActive
                              ? 'software-resource-status is-active'
                              : 'software-resource-status is-inactive'
                          }
                        >
                          {resource.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="software-resource-table__actions">
                        <button
                          type="button"
                          className="software-resource-action-button"
                          onClick={() => onEdit(resource)}
                        >
                          <span aria-hidden="true">&#9998;</span> Edit
                        </button>
                        <button
                          type="button"
                          className="software-resource-action-button danger"
                          onClick={() => onDelete(resource.id)}
                        >
                          <span aria-hidden="true">&#215;</span> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                  {totalFilteredResources === 0 ? (
                    <tr>
                      <td colSpan={8} className="software-resource-table__empty">
                        No software resources found for this category.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
            {totalFilteredResources > 0 ? (
              <div className="software-resource-pagination">
                <button
                  type="button"
                  onClick={() => onPageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
                <span>
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  type="button"
                  onClick={() => onPageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>
            ) : null}
          </>
        )}
      </section>
    </main>
  );
};
