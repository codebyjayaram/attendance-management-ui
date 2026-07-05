import type { SoftwareResourcePresenterProps } from '../types/SoftwareResourceTypes';
import '../styles/SoftwareResource.css';

export const SoftwareResourcePresenter = ({
  resources,
  categories,
  formData,
  isLoading,
  isSaving,
  errorMessage,
  editingId,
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
  onCancelEdit,
}: SoftwareResourcePresenterProps) => {
  return (
    <main className="software-resource-page">
      <section className="software-resource-header">
        <h1>Software Resources</h1>
        <p>Manage software versions and reference materials for students.</p>
      </section>

      <section className="software-resource-form-card">
        <h2>{editingId ? 'Edit Resource' : 'Add Resource'}</h2>
        <form onSubmit={onSubmit} className="software-resource-form">
          <input
            type="text"
            placeholder="Software name"
            value={formData.softwareName}
            onChange={(event) => onInputChange('softwareName', event.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Version"
            value={formData.version}
            onChange={(event) => onInputChange('version', event.target.value)}
            required
          />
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
                {category.categoryName}
              </option>
            ))}
          </select>
          <input
            type="url"
            placeholder="Download link"
            value={formData.downloadLink}
            onChange={(event) => onInputChange('downloadLink', event.target.value)}
            required
          />
          <input
            type="url"
            placeholder="Reference link"
            value={formData.referenceLink}
            onChange={(event) => onInputChange('referenceLink', event.target.value)}
            required
          />
          <textarea
            placeholder="Description"
            value={formData.description}
            onChange={(event) => onInputChange('description', event.target.value)}
            rows={3}
          />
          <label className="software-resource-form__checkbox">
            <input
              type="checkbox"
              checked={formData.isActive}
              onChange={(event) => onInputChange('isActive', String(event.target.checked))}
            />
            Active
          </label>
          <div className="software-resource-form__actions">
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

      {errorMessage ? <p className="software-resource-error">{errorMessage}</p> : null}

      <section className="software-resource-table-card">
        <h2>Resource List</h2>
        {isLoading ? (
          <p>Loading resources...</p>
        ) : (
          <>
            <div className="software-resource-table__controls">
              <label htmlFor="software-resource-category-filter">Filter by category:</label>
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
            <div className="software-resource-table-wrap">
              <table className="software-resource-table">
                <thead>
                  <tr>
                    <th>Software Name</th>
                    <th>Version</th>
                    <th>Category Name</th>
                    <th>Download Link</th>
                    <th>Reference Link</th>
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
                          Download
                        </a>
                      </td>
                      <td>
                        <a href={resource.referenceLink} target="_blank" rel="noreferrer">
                          Reference
                        </a>
                      </td>
                      <td className="software-resource-table__actions">
                        <button type="button" onClick={() => onEdit(resource)}>
                          Edit
                        </button>
                        <button type="button" className="danger" onClick={() => onDelete(resource.id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                  {totalFilteredResources === 0 ? (
                    <tr>
                      <td colSpan={6}>No software resources found.</td>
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
