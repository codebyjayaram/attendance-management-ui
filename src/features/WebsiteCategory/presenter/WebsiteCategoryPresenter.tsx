import type { WebsiteCategoryPresenterProps } from '../types/WebsiteCategoryTypes';
import '../styles/WebsiteCategory.css';

export const WebsiteCategoryPresenter = ({
  categories,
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
}: WebsiteCategoryPresenterProps) => {
  return (
    <main className="website-category-page">
      <section className="website-category-header">
        <h1>Website Categories</h1>
        <p>Manage website category names, descriptions, and active status.</p>
      </section>

      <section className="website-category-form-card">
        <h2>{editingId ? 'Edit Category' : 'Add Category'}</h2>
        <form onSubmit={onSubmit} className="website-category-form">
          <input
            type="text"
            placeholder="Category name"
            value={formData.categoryName}
            onChange={(event) => onInputChange('categoryName', event.target.value)}
            required
          />
          <textarea
            placeholder="Description"
            value={formData.description}
            onChange={(event) => onInputChange('description', event.target.value)}
            rows={3}
            required
          />
          <label className="website-category-form__checkbox">
            <input
              type="checkbox"
              checked={formData.isActive}
              onChange={(event) => onInputChange('isActive', String(event.target.checked))}
            />
            Active
          </label>
          <div className="website-category-form__actions">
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

      {errorMessage ? <p className="website-category-error">{errorMessage}</p> : null}

      <section className="website-category-table-card">
        <h2>Category List</h2>
        {isLoading ? (
          <p>Loading website categories...</p>
        ) : (
          <div className="website-category-table-wrap">
            <table className="website-category-table">
              <thead>
                <tr>
                  <th>Category Name</th>
                  <th>Description</th>
                  <th>Active</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.id}>
                    <td>{category.categoryName}</td>
                    <td>{category.description}</td>
                    <td>{category.isActive ? 'Yes' : 'No'}</td>
                    <td className="website-category-table__actions">
                      <button type="button" onClick={() => onEdit(category)}>
                        Edit
                      </button>
                      <button type="button" className="danger" onClick={() => onDelete(category.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {categories.length === 0 ? (
                  <tr>
                    <td colSpan={4}>No website categories found.</td>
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
