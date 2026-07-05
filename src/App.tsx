import './App.css';
import { useEffect, useMemo, useState } from 'react';
import { Header, type AppPage } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { DashboardContainer } from './features/dashboard/container/DashboardContainer';
import { SoftwareResourceContainer } from './features/SoftwareResource/container/SoftwareResourceContainer';
import { WebsiteCategoryContainer } from './features/WebsiteCategory/container/WebsiteCategoryContainer';
import { WebsiteLinkContainer } from './features/WebsiteLink/container/WebsiteLinkContainer';
import { ProjectMasterContainer } from './features/ProjectMaster/container/ProjectMasterContainer';
import { ExperienceDetailsContainer } from './features/ExperienceDetails/container/ExperienceDetailsContainer';
import { TopicCategoryContainer } from './features/TopicCategory/container/TopicCategoryContainer';
import { TechCategoryContainer } from './features/TechCategory/container/TechCategoryContainer';
import { StudentContainer } from './features/Student/container/StudentContainer';
import { CourseContainer } from './features/Course/container/CourseContainer';
import { StudentSessionContainer } from './features/StudentSession/container/StudentSessionContainer';
import { StudentEnrollmentContainer } from './features/StudentEnrollment/container/StudentEnrollmentContainer';
import { LoginContainer } from './features/login/container/LoginContainer';
import { useAuth } from './features/login/context/AuthProvider';

function App() {
  const { isAuthenticated, session, logout } = useAuth();
  const [activePage, setActivePage] = useState<AppPage>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth > 900 : true
  );
  const isAdmin = Boolean(
    session?.user.roles.includes('ROLE_ADMIN') || session?.user.username === 'admin'
  );
  const allowedPages = useMemo<AppPage[]>(
    () =>
          isAdmin
            ? [
                'dashboard',
                'softwareResource',
                'websiteCategory',
                'websiteLink',
                'projectMaster',
                'experienceDetails',
                'topicCategory',
                'techCategory',
                'student',
                'course',
                'studentSession',
                'studentEnrollment',
              ]
        : ['softwareResource', 'studentSession', 'studentEnrollment'],
    [isAdmin]
  );

  useEffect(() => {
    const handleResize = () => {
      setIsSidebarOpen(window.innerWidth > 900);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!allowedPages.includes(activePage)) {
      setActivePage(allowedPages[0]);
    }
  }, [activePage, allowedPages]);

  const handleNavigate = (page: AppPage) => {
    if (!allowedPages.includes(page)) {
      return;
    }

    setActivePage(page);
    if (window.innerWidth <= 900) {
      setIsSidebarOpen(false);
    }
  };

  if (!isAuthenticated || !session) {
    return <LoginContainer />;
  }

  return (
    <div className={`app-shell ${isSidebarOpen ? 'is-sidebar-open' : ''}`}>
      <Sidebar
        activePage={activePage}
        isAdmin={isAdmin}
        onNavigate={handleNavigate}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <div className="app-shell__content">
        <Header
          activePage={activePage}
          isSidebarOpen={isSidebarOpen}
          isAdmin={isAdmin}
          username={session.user.username}
          onNavigate={handleNavigate}
          onLogout={logout}
          onToggleSidebar={() => setIsSidebarOpen((prevState) => !prevState)}
        />
        {isAdmin && activePage === 'dashboard' ? <DashboardContainer /> : null}
        {activePage === 'softwareResource' ? <SoftwareResourceContainer /> : null}
        {activePage === 'websiteCategory' ? <WebsiteCategoryContainer /> : null}
        {activePage === 'websiteLink' ? <WebsiteLinkContainer /> : null}
        {isAdmin && activePage === 'projectMaster' ? <ProjectMasterContainer /> : null}
        {isAdmin && activePage === 'experienceDetails' ? <ExperienceDetailsContainer /> : null}
        {isAdmin && activePage === 'topicCategory' ? <TopicCategoryContainer /> : null}
        {isAdmin && activePage === 'techCategory' ? <TechCategoryContainer /> : null}
        {isAdmin && activePage === 'student' ? <StudentContainer /> : null}
        {isAdmin && activePage === 'course' ? <CourseContainer /> : null}
        {activePage === 'studentSession' ? <StudentSessionContainer /> : null}
        {activePage === 'studentEnrollment' ? <StudentEnrollmentContainer /> : null}
      </div>
    </div>
  );
}

export default App;
