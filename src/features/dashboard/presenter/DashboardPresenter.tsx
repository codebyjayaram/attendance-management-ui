import type { DashboardPresenterProps } from '../types/DashboardTypes';
import { StudentDetailsChart } from '../view/StudentDetailsChart';
import '../styles/dashboard.css';

export const DashboardPresenter = ({
  username,
  roles,
  studentSummary,
}: DashboardPresenterProps) => {
  const totalStudents = studentSummary.reduce((total, item) => total + item.studentCount, 0);

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <p className="dashboard-header__eyebrow">Academy Management System</p>
        <h1>Dashboard</h1>
        <p className="dashboard-header__meta">
          Signed in as <strong>{username}</strong> ({roles.join(', ')})
        </p>
      </header>

      <section className="dashboard-cards">
        <article>
          <h2>Total Students</h2>
          <p>{totalStudents}</p>
        </article>
        <article>
          <h2>Tracked Years</h2>
          <p>{studentSummary.length}</p>
        </article>
      </section>

      <StudentDetailsChart studentSummary={studentSummary} />
    </main>
  );
};
