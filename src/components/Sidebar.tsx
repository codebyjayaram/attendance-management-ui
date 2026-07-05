import { useEffect, useState } from 'react';
import type { AppPage } from './Header';

interface SidebarProps {
  activePage: AppPage;
  isAdmin: boolean;
  onNavigate: (page: AppPage) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar = ({ activePage, isAdmin, onNavigate, isOpen, onClose }: SidebarProps) => {
  const [isMasterOpen, setIsMasterOpen] = useState<boolean>(false);
  const masterPages: AppPage[] = [
    'projectMaster',
    'experienceDetails',
    'topicCategory',
    'websiteCategory',
    'websiteLink',
    'techCategory',
    'student',
    'course',
  ];

  useEffect(() => {
    if (masterPages.includes(activePage)) {
      setIsMasterOpen(true);
    }
  }, [activePage]);

  const navigateAndClose = (page: AppPage) => {
    onNavigate(page);
    onClose();
  };

  return (
    <>
      <button
        type="button"
        className={`app-sidebar-backdrop ${isOpen ? 'is-open' : ''}`}
        onClick={onClose}
        aria-label="Close menu"
      />
      <aside className={`app-sidebar ${isOpen ? 'is-open' : ''}`}>
      <h1>AMS</h1>
      <p>Academy Management System</p>
      <nav>
        {isAdmin ? (
          <button
            type="button"
            className={activePage === 'dashboard' ? 'is-active' : ''}
            onClick={() => navigateAndClose('dashboard')}
          >
            Dashboard
          </button>
        ) : null}
        {isAdmin ? (
          <button
            type="button"
            className={`app-sidebar-master ${isMasterOpen ? 'is-open' : ''}`}
            onClick={() => setIsMasterOpen((prevState) => !prevState)}
            aria-expanded={isMasterOpen}
          >
            Master
          </button>
        ) : null}
        {isAdmin && isMasterOpen ? (
          <div className="app-sidebar-submenu">
            <button
              type="button"
              className={activePage === 'projectMaster' ? 'is-active' : ''}
              onClick={() => navigateAndClose('projectMaster')}
            >
              Project Master
            </button>
            <button
              type="button"
              className={activePage === 'experienceDetails' ? 'is-active' : ''}
              onClick={() => navigateAndClose('experienceDetails')}
            >
              Experience Details
            </button>
            <button
              type="button"
              className={activePage === 'topicCategory' ? 'is-active' : ''}
              onClick={() => navigateAndClose('topicCategory')}
            >
              Topic Category
            </button>
            <button
              type="button"
              className={activePage === 'websiteCategory' ? 'is-active' : ''}
              onClick={() => navigateAndClose('websiteCategory')}
            >
              Website Category
            </button>
         
            <button
              type="button"
              className={activePage === 'techCategory' ? 'is-active' : ''}
              onClick={() => navigateAndClose('techCategory')}
            >
              Tech Category
            </button>
            <button
              type="button"
              className={activePage === 'student' ? 'is-active' : ''}
              onClick={() => navigateAndClose('student')}
            >
              Student
            </button>
            <button
              type="button"
              className={activePage === 'course' ? 'is-active' : ''}
              onClick={() => navigateAndClose('course')}
            >
              Course
            </button>
          </div>
        ) : null}

          <button
              type="button"
              className={activePage === 'websiteLink' ? 'is-active' : ''}
              onClick={() => navigateAndClose('websiteLink')}
            >
              Website Link
            </button>
        <button
          type="button"
          className={activePage === 'softwareResource' ? 'is-active' : ''}
          onClick={() => navigateAndClose('softwareResource')}
        >
          Software Resource
        </button>
        <button
          type="button"
          className={activePage === 'studentSession' ? 'is-active' : ''}
          onClick={() => navigateAndClose('studentSession')}
        >
          Student Session
        </button>
        <button
          type="button"
          className={activePage === 'studentEnrollment' ? 'is-active' : ''}
          onClick={() => navigateAndClose('studentEnrollment')}
        >
          Student Enrollment
        </button>
      </nav>
      </aside>
    </>
  );
};
