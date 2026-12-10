export function parseCommand(userInput) {
  // TODO: Implement the logic to parse the user input and return an object with the command, subcommand, and arguments
  if (userInput.trim() === '') {
    return null;
  }
  const parts = userInput.trim().split(/\s+/);
  const command = parts[0];
  const subcommand = parts[1];
  const args = parts.slice(2);
  const result = {
    command,
    subcommand,
    args,
  };
  return result;
}
