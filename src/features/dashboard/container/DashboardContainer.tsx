import { DashboardPresenter } from '../presenter/DashboardPresenter';
import type { StudentCountByYear } from '../types/DashboardTypes';
import { useAuth } from '../../login/context/AuthProvider';

const sampleStudentSummary: StudentCountByYear[] = [
  { year: '2021', studentCount: 116 },
  { year: '2022', studentCount: 139 },
  { year: '2023', studentCount: 162 },
  { year: '2024', studentCount: 178 },
  { year: '2025', studentCount: 193 },
];

export const DashboardContainer = () => {
  const { session } = useAuth();

  if (!session) {
    return null;
  }

  return (
    <DashboardPresenter
      username={session.user.username}
      roles={session.user.roles}
      studentSummary={sampleStudentSummary}
    />
  );
};
