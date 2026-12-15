# School Manager

A command-line application for managing a school's trainees and courses. You can create, update, delete and view trainees and courses, and add trainees to courses or remove them. All data is saved locally in JSON files, so it is still there the next time you start the app.

## Getting started

You need [Node.js](https://nodejs.org/) installed.

```
npm install
npm start
```

The app shows a prompt (`>`). Type a command and press Enter. Type `QUIT` or `q` (or press `Ctrl+C`) to exit.

```
> TRAINEE ADD John Doe
CREATED: 12345 John Doe
> q
```

## Running the tests

```
npm test
```

## How commands work

Commands have the format `<COMMAND> <SUB_COMMAND> <PARAMETER1> <PARAMETER2> ...`

- Commands and parameters are separated by one space and contain no spaces.
- Commands are case sensitive: `TRAINEE ADD` works, `trainee add` does not.
- Errors are shown in red and start with `ERROR:`.

## Commands

### Trainees

| Command                                      | What it does                                                                                  |
| -------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `TRAINEE ADD <firstName> <lastName>`         | Creates a trainee with a random unique ID                                                     |
| `TRAINEE UPDATE <ID> <firstName> <lastName>` | Updates a trainee's name                                                                      |
| `TRAINEE DELETE <ID>`                        | Deletes a trainee                                                                             |
| `TRAINEE GET <ID>`                           | Shows a trainee and the courses they take (`Courses: None` if there are none)                 |
| `TRAINEE GETALL`                             | Lists all trainees sorted by last name, with the total                                        |
| `TRAINEE SEARCH <query>`                     | Lists trainees whose first or last name contains the query (case insensitive), with the total |

### Courses

| Command                                 | What it does                                                                                                    |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `COURSE ADD <name> <startDate>`         | Creates a course with a random unique ID. The date format is `yyyy-MM-dd`                                       |
| `COURSE UPDATE <ID> <name> <startDate>` | Updates a course's name and start date                                                                          |
| `COURSE DELETE <ID>`                    | Deletes a course                                                                                                |
| `COURSE JOIN <courseID> <traineeID>`    | Adds a trainee to a course                                                                                      |
| `COURSE LEAVE <courseID> <traineeID>`   | Removes a trainee from a course                                                                                 |
| `COURSE GET <ID>`                       | Shows a course and its participants                                                                             |
| `COURSE GETALL`                         | Lists all courses sorted by start date, with the number of participants (`FULL` for full courses) and the total |

### Export

| Command                  | What it does                                                                         |
| ------------------------ | ------------------------------------------------------------------------------------ |
| `EXPORT HTML <fileName>` | Saves a styled HTML report of all trainees and courses and prints `SAVED <fileName>` |

The report is saved in the parent folder (`../`) of the folder you started the app from. Open it in a browser to view it.

## Rules

- A trainee can join at most **5 courses**.
- A course can have at most **20 participants**.
- A trainee can't join the same course twice.
- IDs are random numbers between 0 and 99999.

## Data

Trainees and courses are stored as JSON in the `data` folder (`trainees.json` and `courses.json`). A course keeps a list of the IDs of its participants.

```json
{
  "id": 87421,
  "name": "Intro to JavaScript",
  "startDate": "2027-02-01",
  "participants": [12345, 12346]
}
```

## Project structure

| File                     | Responsibility                                     |
| ------------------------ | -------------------------------------------------- |
| `src/index.js`           | Starts the app and runs the input loop             |
| `src/command-parser.js`  | Splits the input and sends it to the right command |
| `src/traineeCommands.js` | Trainee commands                                   |
| `src/courseCommands.js`  | Course commands                                    |
| `src/exportHTML.js`      | Builds and saves the HTML report                   |
| `src/storage.js`         | Loads and saves the JSON data                      |
| `tests/`                 | Unit tests                                         |

## Code style

Code is formatted with [Prettier](https://prettier.io/).
