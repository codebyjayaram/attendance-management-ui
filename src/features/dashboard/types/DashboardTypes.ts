export interface StudentCountByYear {
  year: string;
  studentCount: number;
}

export interface DashboardPresenterProps {
  username: string;
  roles: string[];
  studentSummary: StudentCountByYear[];
}
