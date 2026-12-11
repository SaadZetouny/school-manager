import { saveTraineeData, loadTraineeData, loadCourseData } from './storage.js';

function addTrainee(firstName, lastName) {
  if (!firstName || !lastName) {
    console.log('ERROR: Must provide first and last name');
    return;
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
    console.log('ERROR: Must provide ID, first name and last name');
    return;
  }
  const trainees = loadTraineeData();
  const traineeId = Number(id);
  if (!Number.isInteger(traineeId)) {
    console.log(`ERROR: Trainee with ID ${id} does not exist`);
    return;
  }
  const trainee = trainees.find((trainee) => trainee.id === traineeId);
  if (!trainee) {
    console.log(`ERROR: Trainee with ID ${id} does not exist`);
    return;
  }
  trainee.firstName = firstName;
  trainee.lastName = lastName;
  saveTraineeData(trainees);
  console.log(`UPDATED: ${traineeId} ${firstName} ${lastName}`);
}

function deleteTrainee(id) {
  if (id === undefined) {
    console.log('ERROR: Must provide ID');
    return;
  }
  const traineeId = Number(id);
  if (!Number.isInteger(traineeId)) {
    console.log(`ERROR: Trainee with ID ${id} does not exist`);
    return;
  }
  const trainees = loadTraineeData();
  const trainee = trainees.find((trainee) => trainee.id === traineeId);
  const updatedTrainees = trainees.filter(
    (trainee) => trainee.id !== traineeId
  );
  if (!trainee) {
    console.log(`ERROR: Trainee with ID ${id} does not exist`);
    return;
  }
  saveTraineeData(updatedTrainees);
  console.log(`DELETED: ${traineeId} ${trainee.firstName} ${trainee.lastName}`);
}

function fetchTrainee(id) {
  if (id === undefined) {
    console.log('ERROR: Must provide ID');
    return;
  }
  const trainees = loadTraineeData();
  const traineeId = Number(id);
  if (!Number.isInteger(traineeId)) {
    console.log(`ERROR: Trainee with ID ${id} does not exist`);
    return;
  }
  const trainee = trainees.find((trainee) => trainee.id === traineeId);
  if (!trainee) {
    console.log(`ERROR: Trainee with ID ${traineeId} does not exist`);
    return;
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
  }
}
