import type { CoursePresenterProps } from '../types/CourseTypes';
import '../styles/Course.css';

export const CoursePresenter = ({
  courses,
  formData,
  isLoading,
  isSaving,
  errorMessage,
  editingId,
  currentPage,
  totalPages,
  totalCourses,
  onInputChange,
  onSubmit,
  onEdit,
  onDelete,
  onCancelEdit,
  onPageChange,
}: CoursePresenterProps) => {
  return (
    <main className="course-page">
      <section className="course-header">
        <h1>Courses</h1>
        <p>Manage courses from the academy backend.</p>
      </section>

      <section className="course-form-card">
        <h2>{editingId ? 'Edit Course' : 'Add Course'}</h2>
        <form onSubmit={onSubmit} className="course-form">
          <input
            type="text"
            placeholder="Course name"
            value={formData.courseName}
            onChange={(event) => onInputChange('courseName', event.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Course fee"
            value={formData.courseFee}
            onChange={(event) => onInputChange('courseFee', event.target.value)}
            min={0}
            step="0.01"
            required
          />
          <input
            type="number"
            placeholder="Course duration days"
            value={formData.courseDurationDays}
            onChange={(event) => onInputChange('courseDurationDays', event.target.value)}
            min={1}
            step="1"
            required
          />
          <label className="course-form__checkbox">
            <input
              type="checkbox"
              checked={formData.isActive}
              onChange={(event) => onInputChange('isActive', String(event.target.checked))}
            />
            Active
          </label>
          <div className="course-form__actions">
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

      {errorMessage ? <p className="course-error">{errorMessage}</p> : null}

      <section className="course-table-card">
        <h2>Course List</h2>
        {isLoading ? (
          <p>Loading courses...</p>
        ) : (
          <>
            <div className="course-table-wrap">
              <table className="course-table">
                <thead>
                  <tr>
                    <th>Course Name</th>
                    <th>Course Fee</th>
                    <th>Course Duration Days</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map((course) => (
                    <tr key={course.courseId}>
                      <td>{course.courseName}</td>
                      <td>{course.courseFee}</td>
                      <td>{course.courseDurationDays}</td>
                      <td className="course-table__actions">
                        <button type="button" onClick={() => onEdit(course)}>
                          Edit
                        </button>
                        <button type="button" className="danger" onClick={() => onDelete(course.courseId)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                  {totalCourses === 0 ? (
                    <tr>
                      <td colSpan={4}>No courses found.</td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
            {totalCourses > 0 ? (
              <div className="course-pagination">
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
