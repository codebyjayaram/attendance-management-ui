import type { StudentSessionPresenterProps } from '../types/StudentSessionTypes';
import '../styles/StudentSession.css';

export const StudentSessionPresenter = ({
  sessions,
  students,
  formData,
  isLoading,
  isSaving,
  errorMessage,
  editingId,
  currentPage,
  totalPages,
  totalSessions,
  onInputChange,
  onSubmit,
  onEdit,
  onDelete,
  onCancelEdit,
  onPageChange,
}: StudentSessionPresenterProps) => {
  return (
    <main className="student-session-page">
      <section className="student-session-header">
        <h1>Student Sessions</h1>
        <p>Manage student session links and remarks.</p>
      </section>

      <section className="student-session-form-card">
        <h2>{editingId ? 'Edit Student Session' : 'Add Student Session'}</h2>
        <form onSubmit={onSubmit} className="student-session-form">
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
          <input
            type="url"
            placeholder="Google Drive Link"
            value={formData.googleDriveLink}
            onChange={(event) => onInputChange('googleDriveLink', event.target.value)}
            required
          />
          <input
            type="url"
            placeholder="Google Meeting Link"
            value={formData.googleMeetingLink}
            onChange={(event) => onInputChange('googleMeetingLink', event.target.value)}
            required
          />
          <textarea
            rows={3}
            placeholder="Remarks"
            value={formData.remarks}
            onChange={(event) => onInputChange('remarks', event.target.value)}
          />
          <label className="student-session-form__checkbox">
            <input
              type="checkbox"
              checked={formData.isActive}
              onChange={(event) => onInputChange('isActive', String(event.target.checked))}
            />
            Active
          </label>
          <div className="student-session-form__actions">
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

      {errorMessage ? <p className="student-session-error">{errorMessage}</p> : null}

      <section className="student-session-table-card">
        <h2>Session List</h2>
        {isLoading ? (
          <p>Loading student sessions...</p>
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
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sessions.map((studentSession) => (
                    <tr key={studentSession.sessionId}>
                      <td>{studentSession.studentName}</td>
                      <td>
                        <a href={studentSession.googleDriveLink} target="_blank" rel="noreferrer">
                          Drive Link
                        </a>
                      </td>
                      <td>
                        <a href={studentSession.googleMeetingLink} target="_blank" rel="noreferrer">
                          Meeting Link
                        </a>
                      </td>
                      <td>{studentSession.remarks}</td>
                      <td className="student-session-table__actions">
                        <button type="button" onClick={() => onEdit(studentSession)}>
                          Edit
                        </button>
                        <button
                          type="button"
                          className="danger"
                          onClick={() => onDelete(studentSession.sessionId)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                  {totalSessions === 0 ? (
                    <tr>
                      <td colSpan={5}>No student sessions found.</td>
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
