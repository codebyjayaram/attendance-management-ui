export type AppPage =
  | 'dashboard'
  | 'softwareResource'
  | 'websiteCategory'
  | 'websiteLink'
  | 'projectMaster'
  | 'experienceDetails'
  | 'topicCategory'
  | 'techCategory'
  | 'student'
  | 'course'
  | 'studentSession'
  | 'studentEnrollment';

interface HeaderProps {
  activePage: AppPage;
  isSidebarOpen: boolean;
  isAdmin: boolean;
  username: string;
  onNavigate: (page: AppPage) => void;
  onLogout: () => void;
  onToggleSidebar: () => void;
}

export const Header = ({
  activePage,
  isSidebarOpen,
  isAdmin,
  username,
  onNavigate,
  onLogout,
  onToggleSidebar,
}: HeaderProps) => {
  return (
    <header className="app-header">
      <div className="app-header__left">
        <button
          type="button"
          className="app-header__menu"
          onClick={onToggleSidebar}
          aria-label="Toggle menu"
          aria-expanded={isSidebarOpen}
        >
          <span />
          <span />
          <span />
        </button>
        {isAdmin ? (
          <button
            type="button"
            className={activePage === 'dashboard' ? 'is-active' : ''}
            onClick={() => onNavigate('dashboard')}
          >
            Dashboard
          </button>
        ) : null}
        <button
          type="button"
          className={activePage === 'softwareResource' ? 'is-active' : ''}
          onClick={() => onNavigate('softwareResource')}
        >
          Software Resource
        </button>
        <button
          type="button"
          className={activePage === 'studentSession' ? 'is-active' : ''}
          onClick={() => onNavigate('studentSession')}
        >
          Student Session
        </button>
        <button
          type="button"
          className={activePage === 'studentEnrollment' ? 'is-active' : ''}
          onClick={() => onNavigate('studentEnrollment')}
        >
          Student Enrollment
        </button>
      </div>
      <div className="app-header__right">
        <span>{username}</span>
        <button type="button" onClick={onLogout}>
          Logout
        </button>
      </div>
    </header>
  );
};
