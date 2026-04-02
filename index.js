// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const fruits = ['apple', 'banana', 'cherry'];

console.log('Before update:', fruits);

const updateIndex = parseInt(
  prompt('Enter the index of the fruit you want to update: ')
);
const newFruit = prompt('Enter the new fruit name: ');

fruits[updateIndex] = newFruit;

console.log('After updating:', fruits);
