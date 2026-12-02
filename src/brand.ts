/** Curioport: the master brand. Lessons (Fa-Boo-Lous Food Adventure, Number Explorers, …) keep their own identities inside it.
 *  Working brand only: name availability, domains and social accounts have not been established. See docs/brand.md. */
export const BRAND = {
  name: "Curioport",
  wordmark: "curioport",
  tagline: "Open a lesson. Open a world.",
  descriptor: "Interactive lessons for curious classrooms.",
  footer: "Good questions go a long way.",
  intro: "Stories, challenges and conversations for curious classrooms. Explore English and maths, then teach in your own way.",
  description: "Interactive English and maths lessons with presentations, conversations, quizzes, workshops and teacher resources.",
} as const;

/** Shared interface copy (British English). Keep labels literal; the tagline is for the brand introduction only. */
export const COPY = {
  lessons: "Lessons",
  forTeachers: "For teachers",
  findLesson: "Find your next lesson",
  searchPlaceholder: "Search lessons, stories or topics",
  openLesson: "Open lesson",
  startLesson: "Start lesson",
  continueLesson: "Continue lesson",
  lessonOverview: "Lesson overview",
  allLessons: "All lessons",
  teacherNotes: "Teacher notes & answers",
  sources: "Sources & credits",
  keepExploring: "Keep exploring",
  nextInSeries: "Next in this series",
  emptySearch: "No lessons found. Try another word or clear your filters.",
  showAll: "Show all lessons",
  saved: "Saved on this device.",
  saveFailed: "You can keep learning. Your progress could not be saved on this device.",
} as const;

/** Browser tab titles: "<page> · Curioport", or the brand line for the library. */
export const pageTitle = (page?: string) => (page ? `${page} · ${BRAND.name}` : `${BRAND.name} · ${BRAND.tagline}`);
