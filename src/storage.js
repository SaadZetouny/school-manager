import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const TRAINEE_DATA_FILE_PATH = path.join(
  __dirname,
  '..',
  './data/trainees.json'
);
const COURSE_DATA_FILE_PATH = path.join(__dirname, '..', './data/courses.json');

export function loadTraineeData() {
  // Use the fs module to read the trainees.json file
  try {
    const traineeFileContents = fs.readFileSync(
      TRAINEE_DATA_FILE_PATH,
      'utf-8'
    );
    const traineeData = JSON.parse(traineeFileContents);
    return traineeData;
  } catch (error) {
    if (error.code === 'EISDIR') {
      throw new Error(`Path points to a folder, not a file.`, { cause: error });
    } else if (error.name === 'SyntaxError') {
      throw new Error(`Invalid JSON.`, { cause: error });
    } else if (error.code === 'ENOENT') {
      throw new Error(`File missing.`, { cause: error });
    } else {
      throw error;
    }
  }
}

export function saveTraineeData(traineeData) {
  // Use the fs module to write the updated trainee data back to the trainees.json file
  try {
    const traineeDataJson = JSON.stringify(traineeData);
    fs.writeFileSync(TRAINEE_DATA_FILE_PATH, traineeDataJson);
  } catch (error) {
    if (error.code === 'EISDIR') {
      throw new Error(`Path points to a folder, not a file.`, { cause: error });
    } else {
      throw error;
    }
  }
}

export function loadCourseData() {
  try {
    const courseFileContents = fs.readFileSync(COURSE_DATA_FILE_PATH, 'utf-8');
    const courseData = JSON.parse(courseFileContents);
    return courseData;
  } catch (error) {
    if (error.code === 'EISDIR') {
      throw new Error(`Path points to a folder, not a file.`, { cause: error });
    } else if (error.name === 'SyntaxError') {
      throw new Error(`Invalid JSON.`, { cause: error });
    } else if (error.code === 'ENOENT') {
      throw new Error(`File missing.`, { cause: error });
    } else {
      throw error;
    }
  }
}

export function saveCourseData(courseData) {
  try {
    const courseDataJson = JSON.stringify(courseData);
    fs.writeFileSync(COURSE_DATA_FILE_PATH, courseDataJson);
  } catch (error) {
    if (error.code === 'EISDIR') {
      throw new Error(`Path points to a folder, not a file.`, { cause: error });
    } else {
      throw error;
    }
  }
}
