/* Array Statistics

You are given an array of numbers. Your task is to implement a function called arrayStats 
that returns an object containing various statistics about the array.

The returned object should have the following properties:
sum: The sum of all numbers in the array.
average: The average of all numbers in the array (rounded to two decimal places).
min: The minimum value in the array.
max: The maximum value in the array.
*/
function arrayStats(arrayOfNumbers){
    
    const sum = [...arrayOfNumbers].reduce((sum, num) => sum + num);
    const average = (sum/arrayOfNumbers.length).toFixed(2);
    const minNumber = Math.min(...arrayOfNumbers);
    const maxNumber = Math.max(...arrayOfNumbers);

    return {
        sum,
        average,
        minNumber,
        maxNumber,
    };
}

console.log(arrayStats([3,7,80,27]));


