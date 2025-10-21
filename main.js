/* Using Arrays | Lesson 1
Practice: Indices and Bracket
Notation
Instructions
You are managing a library system where books and movies are stored in a 2D
array, with each row representing a shelf, and each column representing an item
on that shelf.
Tasks
Make sure to write the code for each task using only bracket notation.
Task 1: Create a multi-dimensional array with nine books and/or movies of your
choice.
Task 2: Access and log all the elements in the array using bracket notation with
numbers.
Task 3: Access and log all the elements in the array using bracket notation with
variables as indices. Use the variables row and item.
Task 4: Write a loop that prints all the items on the second shelf */









let media = [
    [`Scream`, `Dune`, `The Shining`],
    [`Murderbot`, `Taming the Tiger Within`, `Up`],
    [`Serenity`, `Groundhog Day`, `The Professional`]
];


console.log(media[0][0],media[0][1],media[0][2],media[1][0],media[1][1],media[1][2],media[2][0],media[2][1],media[2][2]);
// log everthing the manual, difficult way with bracket notation.






// print out all items on second shelf only!

    let secondShelfIndex = 1;           // setting index for second shelf
    let secondShelf = media[secondShelfIndex];

    let itemsOnSecondShelf = [];        // to hold second inner array while we work on it


    for (let i = 0; i < secondShelf.length; i++) {
        let currentItem = secondShelf[i];
        itemsOnSecondShelf[i] = currentItem;        // add items to new array using for loop, starting at Murderbot
    }

    for (let itemIndex = 0; itemIndex < itemsOnSecondShelf.length; itemIndex++) {
        console.log(itemsOnSecondShelf[itemIndex]);                // final loop. combine all the bits to log everything from just the second shelf... how to make this more elegant?
    }
