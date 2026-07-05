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
  editingId,
  currentPage,
  totalPages,
  totalEnrollments,
  onInputChange,
  onSubmit,
  onEdit,
  onDelete,
  onCancelEdit,
  onPageChange,
}: StudentEnrollmentPresenterProps) => {
  return (
    <main className="student-enrollment-page">
      <section className="student-enrollment-header">
        <h1>Student Enrollments</h1>
        <p>Manage enrollment records for students and courses.</p>
      </section>

      <section className="student-enrollment-form-card">
        <h2>{editingId ? 'Edit Enrollment' : 'Add Enrollment'}</h2>
        <form onSubmit={onSubmit} className="student-enrollment-form">
          <select
            value={formData.studentId || ''}
            onChange={(event) => onInputChange('studentId', event.target.value)}
            required
          >
            <option value="" disabled>
              Select Student
            </option>
            {students.map((student) => (
              <option key={student.studentId} value={student.studentId}>
                {student.studentName}
              </option>
            ))}
          </select>
          <select
            value={formData.courseId || ''}
            onChange={(event) => onInputChange('courseId', event.target.value)}
            required
          >
            <option value="" disabled>
              Select Course
            </option>
            {courses.map((course) => (
              <option key={course.courseId} value={course.courseId}>
                {course.courseName}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Academic Year (e.g. 2026-2027)"
            value={formData.academicYear}
            onChange={(event) => onInputChange('academicYear', event.target.value)}
            required
          />
          <input
            type="datetime-local"
            placeholder="Start Date"
            value={formData.startDate}
            onChange={(event) => onInputChange('startDate', event.target.value)}
            required
          />
          <input
            type="datetime-local"
            placeholder="End Date"
            value={formData.endDate}
            onChange={(event) => onInputChange('endDate', event.target.value)}
            required
          />
          <input
            type="number"
            min={0}
            step="0.01"
            placeholder="Fee Paid"
            value={formData.feePaid}
            onChange={(event) => onInputChange('feePaid', event.target.value)}
            required
          />
          <textarea
            rows={3}
            placeholder="Remarks"
            value={formData.remarks}
            onChange={(event) => onInputChange('remarks', event.target.value)}
          />
          <label className="student-enrollment-form__checkbox">
            <input
              type="checkbox"
              checked={formData.isActive}
              onChange={(event) => onInputChange('isActive', String(event.target.checked))}
            />
            Active
          </label>
          <div className="student-enrollment-form__actions">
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

      {errorMessage ? <p className="student-enrollment-error">{errorMessage}</p> : null}

      <section className="student-enrollment-table-card">
        <h2>Enrollment List</h2>
        {isLoading ? (
          <p>Loading enrollments...</p>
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
                      <td>{enrollment.remarks}</td>
                      <td className="student-enrollment-table__actions">
                        <button type="button" onClick={() => onEdit(enrollment)}>
                          Edit
                        </button>
                        <button
                          type="button"
                          className="danger"
                          onClick={() => onDelete(enrollment.enrollmentId)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                  {totalEnrollments === 0 ? (
                    <tr>
                      <td colSpan={6}>No enrollments found.</td>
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
