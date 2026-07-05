import type { TopicCategoryPresenterProps } from '../types/TopicCategoryTypes';
import '../styles/TopicCategory.css';

export const TopicCategoryPresenter = ({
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
}: TopicCategoryPresenterProps) => {
  return (
    <main className="topic-category-page">
      <section className="topic-category-header">
        <h1>Topic Categories</h1>
        <p>Manage category names and descriptions used across learning topics.</p>
      </section>

      <section className="topic-category-form-card">
        <h2>{editingId ? 'Edit Category' : 'Add Category'}</h2>
        <form onSubmit={onSubmit} className="topic-category-form">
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
          <label className="topic-category-form__checkbox">
            <input
              type="checkbox"
              checked={formData.isActive}
              onChange={(event) => onInputChange('isActive', String(event.target.checked))}
            />
            Active
          </label>
          <div className="topic-category-form__actions">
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

      {errorMessage ? <p className="topic-category-error">{errorMessage}</p> : null}

      <section className="topic-category-table-card">
        <h2>Category List</h2>
        {isLoading ? (
          <p>Loading topic categories...</p>
        ) : (
          <div className="topic-category-table-wrap">
            <table className="topic-category-table">
              <thead>
                <tr>
                  <th>Category Name</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.id}>
                    <td>{category.categoryName}</td>
                    <td>{category.description}</td>
                    <td className="topic-category-table__actions">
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
                    <td colSpan={3}>No topic categories found.</td>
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
