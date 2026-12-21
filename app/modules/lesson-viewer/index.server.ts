/**
 * Reads and writes behind the Lesson page: the course and curriculum, the
 * Student's progress and watch position, the Discussion thread, and Quizzes.
 */
export {
  getCourseWithDetails,
  getLessonById,
  getModuleById,
  getUserById,
  flattenCourseLessons,
} from "./lib/course";
export {
  getLessonProgress,
  getLessonProgressForCourse,
  markLessonComplete,
  markLessonInProgress,
  getLastWatchPosition,
  calculateWatchProgress,
} from "./lib/progress";
export {
  getCommentById,
  getLessonThread,
  renderThread,
} from "./lib/discussion";
export {
  getQuizByLessonId,
  getQuizWithQuestions,
  getLessonQuiz,
  getBestAttempt,
  computeResult,
} from "./lib/quiz";
