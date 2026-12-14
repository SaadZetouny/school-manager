import promptSync from 'prompt-sync';
import chalk from 'chalk';
import { parseCommand } from './command-parser.js';
import { handleTraineeCommand } from './traineeCommands.js';
import { handleCourseCommand } from './courseCommands.js';
import { exportHTML } from './exportHTML.js';

// This is the entry point of your application.
// Ask user for input, parse the command, and call the appropriate function from courseCommands.js or traineeCommands.js based on the command.

const prompt = promptSync();
let isRunning = true;
while (isRunning) {
  const userInput = prompt('> ');
  if (userInput === 'QUIT' || userInput === 'q' || userInput === null) {
    isRunning = false;
    console.log('Goodbye!');
    continue;
  }
  const parsedCommand = parseCommand(userInput);
  if (parsedCommand === null) {
    continue;
  }
  const { subcommand, args } = parsedCommand;
  try {
    switch (parsedCommand.command) {
      case 'TRAINEE':
        handleTraineeCommand(subcommand, args);
        break;
      case 'COURSE':
        handleCourseCommand(subcommand, args);
        break;
      case 'EXPORT':
        exportHTML(subcommand, args);
        break;
      default:
        console.log(chalk.red('Unknown command'));
    }
  } catch (error) {
    console.log(chalk.red(`ERROR: ${error.message}`));
  }
}
