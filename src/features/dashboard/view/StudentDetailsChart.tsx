import type { StudentCountByYear } from '../types/DashboardTypes';

interface StudentDetailsChartProps {
  studentSummary: StudentCountByYear[];
}

export const StudentDetailsChart = ({ studentSummary }: StudentDetailsChartProps) => {
  const highestCount = Math.max(...studentSummary.map((item) => item.studentCount), 1);

  return (
    <section className="student-chart">
      <h3>Students by Year</h3>
      <div className="student-chart__bars">
        {studentSummary.map((item) => {
          const heightPercent = Math.round((item.studentCount / highestCount) * 100);
          return (
            <article className="student-chart__item" key={item.year}>
              <p>{item.studentCount}</p>
              <div
                className="student-chart__bar"
                style={{ height: `${heightPercent}%` }}
                title={`${item.year}: ${item.studentCount}`}
              />
              <span>{item.year}</span>
            </article>
          );
        })}
      </div>
    </section>
  );
};
