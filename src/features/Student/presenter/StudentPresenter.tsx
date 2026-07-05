import type { StudentPresenterProps } from '../types/StudentTypes';
import '../styles/Student.css';

export const StudentPresenter = ({
  students,
  formData,
  isLoading,
  isSaving,
  errorMessage,
  editingId,
  currentPage,
  totalPages,
  totalStudents,
  onInputChange,
  onSubmit,
  onEdit,
  onDelete,
  onCancelEdit,
  onPageChange,
}: StudentPresenterProps) => {
  return (
    <main className="student-page">
      <section className="student-header">
        <h1>Students</h1>
        <p>Manage student records from the academy backend.</p>
      </section>

      <section className="student-form-card">
        <h2>{editingId ? 'Edit Student' : 'Add Student'}</h2>
        <form onSubmit={onSubmit} className="student-form">
          <input
            type="text"
            placeholder="Student name"
            value={formData.studentName}
            onChange={(event) => onInputChange('studentName', event.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(event) => onInputChange('email', event.target.value)}
            required
          />
          <input
            type="tel"
            placeholder="Mobile number"
            value={formData.mobileNumber}
            onChange={(event) => onInputChange('mobileNumber', event.target.value)}
            required
          />
          <label className="student-form__checkbox">
            <input
              type="checkbox"
              checked={formData.isActive}
              onChange={(event) => onInputChange('isActive', String(event.target.checked))}
            />
            Active
          </label>
          <div className="student-form__actions">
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

      {errorMessage ? <p className="student-error">{errorMessage}</p> : null}

      <section className="student-table-card">
        <h2>Student List</h2>
        {isLoading ? (
          <p>Loading students...</p>
        ) : (
          <>
            <div className="student-table-wrap">
              <table className="student-table">
                <thead>
                  <tr>
                    <th>Student Name</th>
                    <th>Email</th>
                    <th>Mobile Number</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student.studentId}>
                      <td>{student.studentName}</td>
                      <td>{student.email}</td>
                      <td>{student.mobileNumber}</td>
                      <td className="student-table__actions">
                        <button type="button" onClick={() => onEdit(student)}>
                          Edit
                        </button>
                        <button
                          type="button"
                          className="danger"
                          onClick={() => onDelete(student.studentId)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                  {totalStudents === 0 ? (
                    <tr>
                      <td colSpan={4}>No students found.</td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
            {totalStudents > 0 ? (
              <div className="student-pagination">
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
