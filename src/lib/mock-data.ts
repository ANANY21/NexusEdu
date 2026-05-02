export const MOCK_USERS = [
  {
    id: "user_1",
    name: "Admin User",
    email: "admin@example.com",
    role: "ADMIN",
  },
  {
    id: "user_2",
    name: "John Doe",
    email: "student@example.com",
    role: "STUDENT",
    className: "10-A",
  },
  {
    id: "user_3",
    name: "Jane Smith",
    email: "teacher@example.com",
    role: "TEACHER",
  },
];

export const MOCK_SUBJECTS = [
  { id: "sub_1", name: "Mathematics", code: "MATH101" },
  { id: "sub_2", name: "Science", code: "SCI101" },
  { id: "sub_3", name: "English", code: "ENG101" },
  { id: "sub_4", name: "History", code: "HIST101" },
];

export const MOCK_MARKS = [
  { id: "mark_1", score: 85, term: "Term 1", studentId: "user_2", subjectId: "sub_1" },
  { id: "mark_2", score: 78, term: "Term 1", studentId: "user_2", subjectId: "sub_2" },
  { id: "mark_3", score: 92, term: "Term 1", studentId: "user_2", subjectId: "sub_3" },
  { id: "mark_4", score: 88, term: "Term 2", studentId: "user_2", subjectId: "sub_1" },
];
