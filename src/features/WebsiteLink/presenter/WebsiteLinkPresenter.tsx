import type { WebsiteLinkPresenterProps } from '../types/WebsiteLinkTypes';
import '../styles/WebsiteLink.css';

export const WebsiteLinkPresenter = ({
  links,
  categories,
  formData,
  isLoading,
  isSaving,
  errorMessage,
  editingId,
  selectedCategoryFilter,
  onInputChange,
  onCategoryFilterChange,
  onSubmit,
  onEdit,
  onDelete,
  onCancelEdit,
}: WebsiteLinkPresenterProps) => {
  const getDomain = (url: string) => {
    try {
      return new URL(url).hostname.replace(/^www\./, '');
    } catch {
      return url;
    }
  };

  const getCategoryName = (categoryId: number) =>
    categories.find((category) => category.id === categoryId)?.categoryName ?? `Category #${categoryId}`;

  return (
    <main className="website-link-page">
      <section className="website-link-header">
        <h1>Saved Links</h1>
        <p>Manage website links and their categories.</p>
      </section>

      <section className="website-link-form-card">
        <h2>{editingId ? 'Edit Link' : 'Add Link'}</h2>
        <form onSubmit={onSubmit} className="website-link-form">
          <input
            type="url"
            placeholder="Website link"
            value={formData.websiteLink}
            onChange={(event) => onInputChange('websiteLink', event.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Description"
            value={formData.description}
            onChange={(event) => onInputChange('description', event.target.value)}
            required
          />
          <textarea
            placeholder="Remarks"
            value={formData.remarks}
            onChange={(event) => onInputChange('remarks', event.target.value)}
            rows={3}
          />
          <select
            value={formData.categoryId || ''}
            onChange={(event) => onInputChange('categoryId', event.target.value)}
            required
          >
            <option value="" disabled>
              Select category
            </option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.categoryName}
              </option>
            ))}
          </select>
          <label className="website-link-form__checkbox">
            <input
              type="checkbox"
              checked={formData.isActive}
              onChange={(event) => onInputChange('isActive', String(event.target.checked))}
            />
            Active
          </label>
          <div className="website-link-form__actions">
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

      {errorMessage ? <p className="website-link-error">{errorMessage}</p> : null}

      <section className="website-link-table-card">
        <div className="website-link-table-card__header">
          <h2>Website Links</h2>
          <div className="website-link-filter">
            <label htmlFor="website-link-category-filter">Category</label>
            <select
              id="website-link-category-filter"
              value={selectedCategoryFilter}
              onChange={(event) => onCategoryFilterChange(event.target.value)}
            >
              <option value="all">All</option>
              {categories.map((category) => (
                <option key={category.id} value={String(category.id)}>
                  {category.categoryName}
                </option>
              ))}
            </select>
          </div>
        </div>
        {isLoading ? (
          <p>Loading website links...</p>
        ) : (
          <div className="website-link-table-wrap">
            <table className="website-link-table">
              <thead>
                <tr>
                  <th>Website Link</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Active</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {links.map((link) => (
                  <tr key={link.id}>
                    <td>
                      <a href={link.websiteLink} target="_blank" rel="noreferrer">
                        {getDomain(link.websiteLink)}
                      </a>
                    </td>
                    <td>{link.description}</td>
                    <td>{getCategoryName(link.categoryId)}</td>
                    <td>{link.isActive ? 'Yes' : 'No'}</td>
                    <td className="website-link-table__actions">
                      <button type="button" onClick={() => onEdit(link)}>
                        Edit
                      </button>
                      <button type="button" className="danger" onClick={() => onDelete(link.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {links.length === 0 ? (
                  <tr>
                    <td colSpan={4}>No website links found.</td>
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
