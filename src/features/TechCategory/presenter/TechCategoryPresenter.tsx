import type { TechCategoryPresenterProps } from '../types/TechCategoryTypes';
import '../styles/TechCategory.css';

export const TechCategoryPresenter = ({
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
}: TechCategoryPresenterProps) => {
  return (
    <main className="tech-category-page">
      <section className="tech-category-header">
        <h1>Tech Categories</h1>
        <p>Manage technology category names and descriptions.</p>
      </section>

      <section className="tech-category-form-card">
        <h2>{editingId ? 'Edit Category' : 'Add Category'}</h2>
        <form onSubmit={onSubmit} className="tech-category-form">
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
          <div className="tech-category-form__actions">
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

      {errorMessage ? <p className="tech-category-error">{errorMessage}</p> : null}

      <section className="tech-category-table-card">
        <h2>Category List</h2>
        {isLoading ? (
          <p>Loading tech categories...</p>
        ) : (
          <div className="tech-category-table-wrap">
            <table className="tech-category-table">
              <thead>
                <tr>
                  <th>Category Name</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.categoryId}>
                    <td>{category.categoryName}</td>
                    <td>{category.description}</td>
                    <td className="tech-category-table__actions">
                      <button type="button" onClick={() => onEdit(category)}>
                        Edit
                      </button>
                      <button type="button" className="danger" onClick={() => onDelete(category.categoryId)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {categories.length === 0 ? (
                  <tr>
                    <td colSpan={3}>No tech categories found.</td>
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
