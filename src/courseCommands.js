import { saveCourseData, loadCourseData, loadTraineeData } from './storage.js';

const randomId = () => Math.floor(Math.random() * 100000);
const MAX_COURSE_PARTICIPANTS = 20;
const MAX_COURSES_PER_TRAINEE = 5;

function isValidISODate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);
  return (
    !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}

function addCourse(args) {
  if (args.length !== 2) {
    throw new Error(`Must provide course name and start date`);
  }

  const [name, startDate] = args;

  if (!isValidISODate(startDate)) {
    throw new Error(`Invalid start date. Must be in yyyy-MM-dd format`);
  }
  const courses = loadCourseData();
  const usedIds = [];
  for (const course of courses) {
    usedIds.push(course.id);
  }
  let id = randomId();
  while (usedIds.includes(id)) {
    id = randomId();
  }

  const newCourse = { id, name, startDate, participants: [] };
  courses.push(newCourse);
  saveCourseData(courses);
  console.log(`CREATED: ${id} ${name} ${startDate}`);
}

function updateCourse(args) {
  if (args.length !== 3) {
    throw new Error(`Must provide ID, name and start date.`);
  }
  const courses = loadCourseData();
  const [id, name, startDate] = args;

  if (!isValidISODate(startDate)) {
    throw new Error(`Invalid start date. Must be in yyyy-MM-dd format`);
  }

  for (const course of courses) {
    if (course.id === Number(id)) {
      course.name = name;
      course.startDate = startDate;
      saveCourseData(courses);
      console.log(`UPDATED: ${id}, ${name}, ${startDate}`);
      return;
    }
  }
  throw new Error(`Course with ID ${id} does not exist`);
}

function deleteCourse(args) {
  if (args.length !== 1) {
    throw new Error(`Must provide a course ID.`);
  }
  const courses = loadCourseData();
  const [id] = args;
  const deletedCourseIndex = courses.findIndex(
    (course) => course.id === Number(id)
  );
  if (deletedCourseIndex === -1) {
    throw new Error(`Course with ID ${id} does not exist`);
  }
  const deletedCourse = courses[deletedCourseIndex];
  courses.splice(deletedCourseIndex, 1);
  saveCourseData(courses);
  console.log(`DELETED: ${id} ${deletedCourse.name}`);
}

function joinCourse(args) {
  if (args.length !== 2) {
    throw new Error(`Must provide a course ID and trainee ID.`);
  }

  const [courseIdInput, traineeIdInput] = args;
  const courseId = Number(courseIdInput);
  const traineeId = Number(traineeIdInput);

  const courses = loadCourseData();
  const trainees = loadTraineeData();
  const courseToJoin = courses.find((item) => item.id === courseId);

  if (!courseToJoin) {
    throw new Error(`Course with ID ${courseId} does not exist.`);
  }

  const trainee = trainees.find((item) => item.id === traineeId);

  if (!trainee) {
    throw new Error(`Trainee with ID ${traineeId} does not exist.`);
  }

  if (courseToJoin.participants.includes(traineeId)) {
    throw new Error(`The Trainee has already joined course ${courseId}.`);
  }

  if (courseToJoin.participants.length >= MAX_COURSE_PARTICIPANTS) {
    throw new Error(`The course is full.`);
  }

  const enrolledCourseCount = courses.filter((course) =>
    course.participants.includes(traineeId)
  ).length;

  if (enrolledCourseCount >= MAX_COURSES_PER_TRAINEE) {
    throw new Error(`A trainee is not allowed to join more than 5 courses`);
  }

  courseToJoin.participants.push(traineeId);
  saveCourseData(courses);
  console.log(
    `${trainee.firstName} ${trainee.lastName} Joined ${courseToJoin.name}`
  );
}

function leaveCourse(args) {
  if (args.length !== 2) {
    throw new Error(`Must provide a course ID and trainee ID`);
  }

  const [courseIdInput, traineeIdInput] = args;
  const courseId = Number(courseIdInput);
  const traineeId = Number(traineeIdInput);
  const courses = loadCourseData();
  const trainees = loadTraineeData();
  const courseToLeave = courses.find((item) => item.id === courseId);

  if (!courseToLeave) {
    throw new Error(`Course with ID ${courseId} does not exist`);
  }

  const trainee = trainees.find((item) => item.id === traineeId);

  if (!trainee) {
    throw new Error(`Trainee with ID ${traineeId} does not exist`);
  }

  const participantIndex = courseToLeave.participants.indexOf(traineeId);

  if (participantIndex === -1) {
    throw new Error(`The Trainee did not join the course`);
  }

  courseToLeave.participants.splice(participantIndex, 1);
  saveCourseData(courses);
  console.log(
    `${trainee.firstName} ${trainee.lastName} Left ${courseToLeave.name}`
  );
}

function getCourse(args) {
  if (args.length !== 1) {
    throw new Error(`Must provide a course ID.`);
  }

  const [id] = args;
  const courseId = Number(id);
  const courses = loadCourseData();
  const courseToGet = courses.find((item) => item.id === courseId);

  if (!courseToGet) {
    throw new Error(`Course with ID ${courseId} does not exist.`);
  }

  const trainees = loadTraineeData();
  const participants = courseToGet.participants.map((participantId) => {
    const trainee = trainees.find((item) => item.id === participantId);

    return `- ${trainee.id} ${trainee.firstName} ${trainee.lastName}`;
  });
  const participantList = participants.length
    ? participants.join('\n')
    : 'None';

  console.log(
    `${courseToGet.id} ${courseToGet.name} ${courseToGet.startDate}\nParticipants (${participants.length}):\n${participantList}`
  );
}

function getAllCourses() {
  const courses = loadCourseData();
  const sortedCourses = [...courses].sort((firstCourse, secondCourse) =>
    firstCourse.startDate.localeCompare(secondCourse.startDate)
  );
  const courseRows = sortedCourses.map((course) => {
    const fullLabel =
      course.participants.length >= MAX_COURSE_PARTICIPANTS ? ' FULL' : '';

    return `${course.id} ${course.name} ${course.startDate} ${course.participants.length}${fullLabel}`;
  });

  console.log(`Courses:\n${courseRows.join('\n')}\n\nTotal: ${courses.length}`);
}

export function handleCourseCommand(subcommand, args) {
  switch (subcommand) {
    case 'add':
      addCourse(args);
      break;
    case 'update':
      updateCourse(args);
      break;
    case 'delete':
      deleteCourse(args);
      break;
    case 'join':
      joinCourse(args);
      break;
    case 'leave':
      leaveCourse(args);
      break;
    case 'get':
      getCourse(args);
      break;
    case 'getAll':
      if (args.length !== 0) {
        throw new Error(`The getAll command does not accept arguments.`);
      }
      getAllCourses();
      break;
    default:
      throw new Error(`Unknown course subcommand: ${subcommand}`);
  }
}
