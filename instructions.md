**Objective:** Write a JavaScript program that updates an element in an array using a prompt to receive the user's input for the new value and the index of the element to be replaced.

## Steps
1. Create an array named `fruits` containing an initial list of fruit names, for example: `['apple', 'banana', 'cherry']`.
2. Console log the `fruits` array with a message indicating that it shows the list of fruits before updating
3. Use a prompt to ask the user for the index of the element they want to update, and store the value in the variable `updateIndex`. Convert the input into a number using `parseInt()`: 
4. Use another prompt to ask the user for the new fruit name they want to replace the old one, and store the value in the variable `newFruit`
5. Update the element in the `fruits` array using the `updateIndex` and `newFruit`

```js
fruits[updateIndex] = newFruit;
```

8. Console log the `fruits` array with a message indicating that it shows the list of fruits after updating,.



When you run the code and provide the input, you will see output similar to the following:

```
Before updating: [ 'apple', 'banana', 'cherry' ]
Enter the index of the fruit you want to update: > 1
Enter the new fruit name: > pineapple
After updating: [ 'apple', 'pineapple', 'cherry' ]
```

<details>
<summary>Full Code</summary>

```javascript
const fruits = ['apple', 'banana', 'cherry'];

console.log('Before updating:', fruits);

const updateIndex = parseInt(prompt('Enter the index of the fruit you want to update:'));
const newFruit = prompt('Enter the new fruit name:');

fruits[updateIndex] = newFruit;

console.log('After updating:', fruits);
```
</details>