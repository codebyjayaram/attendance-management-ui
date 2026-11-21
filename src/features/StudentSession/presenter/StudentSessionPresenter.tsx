import type { StudentSessionPresenterProps } from '../types/StudentSessionTypes';
import '../styles/StudentSession.css';

export const StudentSessionPresenter = ({
  sessions,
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
  totalSessions,
  onInputChange,
  onSubmit,
  onEdit,
  onDelete,
  onToggleForm,
  onCancelForm,
  onPageChange,
}: StudentSessionPresenterProps) => {
  return (
    <main className="student-session-page">
      <section className="student-session-header">
        <div>
          <h1>Student Sessions</h1>
          <p>Manage student session links and remarks.</p>
        </div>
        <button
          type="button"
          className="student-session-toggle"
          onClick={onToggleForm}
          aria-expanded={isFormOpen}
        >
          {isFormOpen ? '− Close Form' : '+ Add Student Session'}
        </button>
      </section>

      {isFormOpen ? (
        <section className="student-session-form-card" aria-labelledby="student-session-form-title">
          <h2 id="student-session-form-title">
            {editingId ? 'Edit Student Session' : 'Add Student Session'}
          </h2>
          <form onSubmit={onSubmit} className="student-session-form">
            <div className="student-session-form__field">
              <label htmlFor="student-session-student">Student Name</label>
              <select
                id="student-session-student"
                value={formData.studentId || ''}
                onChange={(event) => onInputChange('studentId', event.target.value)}
                required
              >
                <option value="" disabled>
                  Select a student
                </option>
                {students.map((student) => (
                  <option key={student.studentId} value={student.studentId}>
                    {student.studentId} — {student.studentName}
                  </option>
                ))}
              </select>
            </div>

            <div className="student-session-form__field">
              <label htmlFor="student-session-drive-link">Google Drive Link</label>
              <input
                id="student-session-drive-link"
                type="url"
                placeholder="https://drive.google.com/..."
                value={formData.googleDriveLink}
                onChange={(event) => onInputChange('googleDriveLink', event.target.value)}
                required
              />
            </div>

            <div className="student-session-form__field">
              <label htmlFor="student-session-meeting-link">Google Meeting Link</label>
              <input
                id="student-session-meeting-link"
                type="url"
                placeholder="https://meet.google.com/..."
                value={formData.googleMeetingLink}
                onChange={(event) => onInputChange('googleMeetingLink', event.target.value)}
                required
              />
            </div>

            <div className="student-session-form__field student-session-form__field--full">
              <label htmlFor="student-session-remarks">Remarks</label>
              <textarea
                id="student-session-remarks"
                rows={3}
                placeholder="Add any relevant notes"
                value={formData.remarks}
                onChange={(event) => onInputChange('remarks', event.target.value)}
              />
            </div>

            <label className="student-session-form__checkbox">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(event) => onInputChange('isActive', String(event.target.checked))}
              />
              <span>Active Status</span>
            </label>

            <div className="student-session-form__actions">
              <button type="submit" className="student-session-button" disabled={isSaving}>
                {isSaving ? 'Saving...' : editingId ? 'Update Session' : 'Create Session'}
              </button>
              <button type="button" className="student-session-button secondary" onClick={onCancelForm}>
                Cancel
              </button>
            </div>
          </form>
        </section>
      ) : null}

      {errorMessage ? (
        <p className="student-session-error" role="alert">
          {errorMessage}
        </p>
      ) : null}
      {successMessage ? (
        <p className="student-session-success" role="status">
          {successMessage}
        </p>
      ) : null}

      <section className="student-session-table-card">
        <div className="student-session-table-card__header">
          <div>
            <h2>Student Session List</h2>
            <p>
              {totalSessions} {totalSessions === 1 ? 'session' : 'sessions'} total
            </p>
          </div>
        </div>
        {isLoading ? (
          <p className="student-session-table-card__message">Loading student sessions...</p>
        ) : (
          <>
            <div className="student-session-table-wrap">
              <table className="student-session-table">
                <thead>
                  <tr>
                    <th>Student Name</th>
                    <th>Google Drive Link</th>
                    <th>Google Meeting Link</th>
                    <th>Remarks</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sessions.map((studentSession) => (
                    <tr key={studentSession.sessionId}>
                      <td>{studentSession.studentName}</td>
                      <td>
                        <a href={studentSession.googleDriveLink} target="_blank" rel="noreferrer">
                          Open Drive <span aria-hidden="true">↗</span>
                        </a>
                      </td>
                      <td>
                        <a href={studentSession.googleMeetingLink} target="_blank" rel="noreferrer">
                          Open Meeting <span aria-hidden="true">↗</span>
                        </a>
                      </td>
                      <td className="student-session-table__remarks">{studentSession.remarks || '—'}</td>
                      <td>
                        <span
                          className={
                            studentSession.isActive
                              ? 'student-session-status is-active'
                              : 'student-session-status is-inactive'
                          }
                        >
                          {studentSession.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="student-session-table__actions">
                        <button
                          type="button"
                          className="student-session-action-button"
                          onClick={() => onEdit(studentSession)}
                        >
                          <span aria-hidden="true">✎</span> Edit
                        </button>
                        <button
                          type="button"
                          className="student-session-action-button danger"
                          onClick={() => onDelete(studentSession.sessionId)}
                        >
                          <span aria-hidden="true">×</span> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                  {totalSessions === 0 ? (
                    <tr>
                      <td colSpan={6} className="student-session-table__empty">
                        No student sessions yet. Select “Add Student Session” to create one.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
            {totalSessions > 0 ? (
              <div className="student-session-pagination">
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
