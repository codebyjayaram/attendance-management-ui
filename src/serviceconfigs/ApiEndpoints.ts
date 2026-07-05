export const API_ENDPOINTS = {
  AUTH: {
    SIGNIN: '/api/auth/signin',
  },
  SOFTWARE_RESOURCE: {
    BASE: '/ams-backend/api/software-resources',
    BY_ID: (id: number) => `/ams-backend/api/software-resources/${id}`,
  },
  PROJECT_MASTER: {
    BASE: '/ams-backend/api/v1/project-masters',
    BY_ID: (id: number) => `/ams-backend/api/v1/project-masters/${id}`,
  },
  EXPERIENCE_DETAILS: {
    BASE: '/ams-backend/api/v1/experience-details',
    BY_ID: (id: number) => `/ams-backend/api/v1/experience-details/${id}`,
  },
  TOPIC_CATEGORY: {
    BASE: '/ams-backend/api/v1/topic-categories',
    BY_ID: (id: number) => `/ams-backend/api/v1/topic-categories/${id}`,
  },
  WEBSITE_CATEGORY: {
    BASE: '/ams-backend/api/v1/website-categories',
    BY_ID: (id: number) => `/ams-backend/api/v1/website-categories/${id}`,
  },
  WEBSITE_LINK: {
    BASE: '/ams-backend/api/v1/website-links',
    BY_ID: (id: number) => `/ams-backend/api/v1/website-links/${id}`,
  },
  TECH_CATEGORY: {
    BASE: '/ams-backend/api/v1/category-masters',
    BY_ID: (id: number) => `/ams-backend/api/v1/category-masters/${id}`,
  },
  STUDENT: {
    BASE: '/ams-backend/api/v1/students',
    BY_ID: (id: number) => `/ams-backend/api/v1/students/${id}`,
  },
  COURSE: {
    BASE: '/ams-backend/api/v1/courses',
    BY_ID: (id: number) => `/ams-backend/api/v1/courses/${id}`,
  },
  STUDENT_ENROLLMENT: {
    BASE: '/ams-backend/api/v1/student-enrollments',
    BY_ID: (id: number) => `/ams-backend/api/v1/student-enrollments/${id}`,
  },
  STUDENT_SESSION: {
    BASE: '/ams-backend/api/v1/student-sessions',
    BY_ID: (id: number) => `/ams-backend/api/v1/student-sessions/${id}`,
  },
} as const;
