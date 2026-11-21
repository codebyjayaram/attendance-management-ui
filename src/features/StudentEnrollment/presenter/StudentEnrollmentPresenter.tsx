import type { StudentEnrollmentPresenterProps } from '../types/StudentEnrollmentTypes';
import '../styles/StudentEnrollment.css';

export const StudentEnrollmentPresenter = ({
  enrollments,
  courses,
  students,
  formData,
  isLoading,
  isSaving,
  errorMessage,
  successMessage,
  editingId,
  isFormOpen,
  currentPage,
  totalPages,
  totalEnrollments,
  onInputChange,
  onSubmit,
  onEdit,
  onDelete,
  onToggleForm,
  onCancelForm,
  onPageChange,
}: StudentEnrollmentPresenterProps) => {
  return (
    <main className="student-enrollment-page">
      <section className="student-enrollment-header">
        <div>
          <h1>Student Enrollments</h1>
          <p>Manage enrollment records for students and courses.</p>
        </div>
        <button
          type="button"
          className="student-enrollment-toggle"
          onClick={onToggleForm}
          aria-expanded={isFormOpen}
        >
          {isFormOpen ? '- Close Form' : '+ Add Enrollment'}
        </button>
      </section>

      {isFormOpen ? (
        <section className="student-enrollment-form-card" aria-labelledby="student-enrollment-form-title">
          <h2 id="student-enrollment-form-title">
            {editingId ? 'Edit Enrollment' : 'Add Enrollment'}
          </h2>
          <form onSubmit={onSubmit} className="student-enrollment-form">
            <div className="student-enrollment-form__field">
              <label htmlFor="student-enrollment-student">Student Name</label>
              <select
                id="student-enrollment-student"
                value={formData.studentId || ''}
                onChange={(event) => onInputChange('studentId', event.target.value)}
                required
              >
                <option value="" disabled>
                  Select a student
                </option>
                {students.map((student) => (
                  <option key={student.studentId} value={student.studentId}>
                    {student.studentId} - {student.studentName}
                  </option>
                ))}
              </select>
            </div>

            <div className="student-enrollment-form__field">
              <label htmlFor="student-enrollment-course">Course Name</label>
              <select
                id="student-enrollment-course"
                value={formData.courseId || ''}
                onChange={(event) => onInputChange('courseId', event.target.value)}
                required
              >
                <option value="" disabled>
                  Select a course
                </option>
                {courses.map((course) => (
                  <option key={course.courseId} value={course.courseId}>
                    {course.courseName}
                  </option>
                ))}
              </select>
            </div>

            <div className="student-enrollment-form__field">
              <label htmlFor="student-enrollment-academic-year">Academic Year</label>
              <input
                id="student-enrollment-academic-year"
                type="text"
                placeholder="For example: 2026-2027"
                value={formData.academicYear}
                onChange={(event) => onInputChange('academicYear', event.target.value)}
                required
              />
            </div>

            <div className="student-enrollment-form__field">
              <label htmlFor="student-enrollment-start-date">Start Date</label>
              <input
                id="student-enrollment-start-date"
                type="datetime-local"
                value={formData.startDate}
                onChange={(event) => onInputChange('startDate', event.target.value)}
                required
              />
            </div>

            <div className="student-enrollment-form__field">
              <label htmlFor="student-enrollment-end-date">End Date</label>
              <input
                id="student-enrollment-end-date"
                type="datetime-local"
                value={formData.endDate}
                onChange={(event) => onInputChange('endDate', event.target.value)}
                required
              />
            </div>

            <div className="student-enrollment-form__field">
              <label htmlFor="student-enrollment-fee-paid">Fee Paid</label>
              <input
                id="student-enrollment-fee-paid"
                type="number"
                min={0}
                step="0.01"
                placeholder="0.00"
                value={formData.feePaid}
                onChange={(event) => onInputChange('feePaid', event.target.value)}
                required
              />
            </div>

            <div className="student-enrollment-form__field student-enrollment-form__field--full">
              <label htmlFor="student-enrollment-remarks">Remarks</label>
              <textarea
                id="student-enrollment-remarks"
                rows={3}
                placeholder="Add any relevant notes"
                value={formData.remarks}
                onChange={(event) => onInputChange('remarks', event.target.value)}
              />
            </div>

            <label className="student-enrollment-form__checkbox">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(event) => onInputChange('isActive', String(event.target.checked))}
              />
              <span>Active Status</span>
            </label>

            <div className="student-enrollment-form__actions">
              <button type="submit" className="student-enrollment-button" disabled={isSaving}>
                {isSaving ? 'Saving...' : editingId ? 'Update Enrollment' : 'Create Enrollment'}
              </button>
              <button
                type="button"
                className="student-enrollment-button secondary"
                onClick={onCancelForm}
              >
                Cancel
              </button>
            </div>
          </form>
        </section>
      ) : null}

      {errorMessage ? (
        <p className="student-enrollment-error" role="alert">
          {errorMessage}
        </p>
      ) : null}
      {successMessage ? (
        <p className="student-enrollment-success" role="status">
          {successMessage}
        </p>
      ) : null}

      <section className="student-enrollment-table-card">
        <div className="student-enrollment-table-card__header">
          <div>
            <h2>Student Enrollment List</h2>
            <p>
              {totalEnrollments} {totalEnrollments === 1 ? 'enrollment' : 'enrollments'} total
            </p>
          </div>
        </div>
        {isLoading ? (
          <p className="student-enrollment-table-card__message">Loading enrollments...</p>
        ) : (
          <>
            <div className="student-enrollment-table-wrap">
              <table className="student-enrollment-table">
                <thead>
                  <tr>
                    <th>Student Name</th>
                    <th>Course Name</th>
                    <th>Academic Year</th>
                    <th>Fee Paid</th>
                    <th>Remarks</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {enrollments.map((enrollment) => (
                    <tr key={enrollment.enrollmentId}>
                      <td>{enrollment.studentName}</td>
                      <td>{enrollment.courseName}</td>
                      <td>{enrollment.academicYear}</td>
                      <td>{enrollment.feePaid}</td>
                      <td className="student-enrollment-table__remarks">{enrollment.remarks || '--'}</td>
                      <td>
                        <span
                          className={
                            enrollment.isActive
                              ? 'student-enrollment-status is-active'
                              : 'student-enrollment-status is-inactive'
                          }
                        >
                          {enrollment.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="student-enrollment-table__actions">
                        <button
                          type="button"
                          className="student-enrollment-action-button"
                          onClick={() => onEdit(enrollment)}
                        >
                          <span aria-hidden="true">&#9998;</span> Edit
                        </button>
                        <button
                          type="button"
                          className="student-enrollment-action-button danger"
                          onClick={() => onDelete(enrollment.enrollmentId)}
                        >
                          <span aria-hidden="true">&#215;</span> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                  {totalEnrollments === 0 ? (
                    <tr>
                      <td colSpan={7} className="student-enrollment-table__empty">
                        No enrollment records yet. Select Add Enrollment to create one.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
            {totalEnrollments > 0 ? (
              <div className="student-enrollment-pagination">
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
