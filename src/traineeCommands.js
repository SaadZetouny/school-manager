import {
  saveTraineeData,
  loadTraineeData,
  loadCourseData,
  saveCourseData,
} from './storage.js';

function addTrainee(firstName, lastName) {
  if (!firstName || !lastName) {
    throw new Error('Must provide first and last name');
  }
  const trainees = loadTraineeData();
  let id;
  do {
    id = Math.floor(Math.random() * 100000);
  } while (trainees.some((trainee) => trainee.id === id));

  const trainee = {
    firstName,
    lastName,
    id,
  };
  trainees.push(trainee);
  saveTraineeData(trainees);
  console.log(`CREATED: ${id} ${firstName} ${lastName}`);
}

function updateTrainee(id, firstName, lastName) {
  if (id === undefined || !firstName || !lastName) {
    throw new Error('Must provide ID, first name and last name');
  }
  const trainees = loadTraineeData();
  const traineeId = Number(id);
  if (!Number.isInteger(traineeId)) {
    throw new Error(`Trainee with ID ${id} does not exist`);
  }
  const trainee = trainees.find((trainee) => trainee.id === traineeId);
  if (!trainee) {
    throw new Error(`Trainee with ID ${id} does not exist`);
  }
  trainee.firstName = firstName;
  trainee.lastName = lastName;
  saveTraineeData(trainees);
  console.log(`UPDATED: ${traineeId} ${firstName} ${lastName}`);
}

function deleteTrainee(id) {
  if (id === undefined) {
    throw new Error('Must provide ID');
  }
  const traineeId = Number(id);
  if (!Number.isInteger(traineeId)) {
    throw new Error(`Trainee with ID ${id} does not exist`);
  }
  const trainees = loadTraineeData();
  const trainee = trainees.find((trainee) => trainee.id === traineeId);
  if (!trainee) {
    throw new Error(`Trainee with ID ${id} does not exist`);
  }
  const updatedTrainees = trainees.filter(
    (trainee) => trainee.id !== traineeId
  );
  const courses = loadCourseData();

  const updatedCourses = courses.map((course) => {
    return {
      ...course,
      participants: course.participants.filter(
        (participant) => participant !== traineeId
      ),
    };
  });
  saveTraineeData(updatedTrainees);
  saveCourseData(updatedCourses);
  console.log(`DELETED: ${traineeId} ${trainee.firstName} ${trainee.lastName}`);
}

function fetchTrainee(id) {
  if (id === undefined) {
    throw new Error('Must provide ID');
  }
  const trainees = loadTraineeData();
  const traineeId = Number(id);
  if (!Number.isInteger(traineeId)) {
    throw new Error(`Trainee with ID ${id} does not exist`);
  }
  const trainee = trainees.find((trainee) => trainee.id === traineeId);
  if (!trainee) {
    throw new Error(`Trainee with ID ${traineeId} does not exist`);
  }
  const courses = loadCourseData();
  const traineeCourses = courses.filter((course) =>
    course.participants.includes(traineeId)
  );
  const courseNames = traineeCourses.map((course) => course.name);
  const courseNamesString = courseNames.join(', ');
  if (traineeCourses.length === 0) {
    console.log(`${traineeId} ${trainee.firstName} ${trainee.lastName}`);
    console.log('Courses: None');
  } else {
    console.log(`${traineeId} ${trainee.firstName} ${trainee.lastName}`);
    console.log(`Courses: ${courseNamesString}`);
  }
}

function fetchAllTrainees() {
  const trainees = loadTraineeData();
  const sortedTrainees = trainees.sort((a, b) =>
    a.lastName.localeCompare(b.lastName)
  );
  console.log('Trainees:');
  sortedTrainees.forEach((trainee) => {
    console.log(`${trainee.id} ${trainee.firstName} ${trainee.lastName}`);
  });
  const totalTrainees = sortedTrainees.length;
  console.log(`Total: ${totalTrainees}`);
}
function searchTrainees(query) {
  if (query === undefined) {
    throw new Error('Must provide a query');
  }
  const trimmedQuery = query.trim();
  if (trimmedQuery === '') {
    throw new Error('Must provide a query');
  }
  const trainees = loadTraineeData();
  const filteredTrainees = trainees.filter((trainee) => {
    const { firstName, lastName } = trainee;
    if (
      firstName.toLowerCase().includes(trimmedQuery.toLowerCase()) ||
      lastName.toLowerCase().includes(trimmedQuery.toLowerCase())
    ) {
      return true;
    }
  });
  console.log('Results:');
  filteredTrainees.forEach((trainee) => {
    console.log(`${trainee.id} ${trainee.firstName} ${trainee.lastName}`);
  });
  const totalTrainees = filteredTrainees.length;
  console.log(`Total: ${totalTrainees}`);
  return filteredTrainees;
}
export function handleTraineeCommand(subcommand, args) {
  switch (subcommand) {
    case 'ADD':
      addTrainee(args[0], args[1]);
      break;
    case 'UPDATE':
      updateTrainee(args[0], args[1], args[2]);
      break;
    case 'DELETE':
      deleteTrainee(args[0]);
      break;
    case 'GET':
      fetchTrainee(args[0]);
      break;
    case 'GETALL':
      fetchAllTrainees();
      break;
    case 'SEARCH':
      searchTrainees(args[0]);
      break;
    default:
      throw new Error(`Unknown trainee subcommand: ${subcommand}`);
  }
}
