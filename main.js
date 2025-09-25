import readline from 'node:readline';
import { stdin as input, stdout as output } from 'node:process';
import chalk from 'chalk'
import * as operations from "./operations.js"
import * as history from "./history.js"

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function askQuestion() {
  rl.question(chalk.blue('Enter operation (add/sub/mul/div) or "history" or "clear" or "quit": '), (op) => {
    if (op === 'quit') {
      console.log(chalk.yellow('Goodbye!'));
      rl.close();
      return;
    }

    if (op === 'history') {
      console.log(chalk.green('Calculation History:'));
      const hist = history.getHistory();
      if (hist.length === 0) {
        console.log(chalk.yellow('No history yet.'));
      } else {
        hist.forEach((entry, index) => console.log(chalk.yellow(`${index + 1}. ${entry}`)));
      }
      askQuestion();
      return;
    }

    if (op === 'clear') {
      history.clearHistory();
      console.log(chalk.green('History cleared.'));
      askQuestion();
      return;
    }

    // Get numbers for calculation
    rl.question(chalk.blue('Enter first number: '), (aStr) => {
      rl.question(chalk.blue('Enter second number: '), (bStr) => {
        const num1 = parseFloat(aStr);
        const num2 = parseFloat(bStr);

        if (isNaN(num1) || isNaN(num2)) {
          console.log(chalk.red('Invalid numbers. Please enter valid numbers.'));
          askQuestion();
          return;
        }

        let result;
        let opSymbol;

        // Use custom operations module
        switch (op.toLowerCase()) {
          case 'add':
            result = operations.add(num1, num2);
            opSymbol = '+';
            break;
          case 'sub':
            result = operations.sub(num1, num2);
            opSymbol = '-';
            break;
          case 'mul':
            result = operations.mul(num1, num2);
            opSymbol = '*';
            break;
          case 'div':
            result = operations.div(num1, num2);
            opSymbol = '/';
            break;
          default:
            console.log(chalk.red('Invalid operation. Use add, sub, mul, or div.'));
            askQuestion();
            return;
        }

        // Use custom history module to log the operation
        history.addToHistory(num1, opSymbol, num2, result);

        // Display result using chalk for color
        console.log(chalk.green(`Result: ${num1} ${opSymbol} ${num2} = ${result}`));
        askQuestion();
      });
    });
  });
}

// Start the interactive loop
console.log(chalk.cyan('Welcome to the Node.js Calculator!'));
askQuestion();