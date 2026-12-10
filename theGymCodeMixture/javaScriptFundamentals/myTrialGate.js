/* My Trial Gate

Write a function `groupWordsByLength` that accepts 
an array of strings and returns an object grouping the words according to their length.

Each key should represent a word length, and its corresponding value should be an array containing all words of that length.

groupWordsByLength(["cat", "dog", "apple", "hi", "banana"]);
// {
//   2: ["hi"],
//   3: ["cat", "dog"],
//   5: ["apple"],
//   6: ["banana"]
// }

groupWordsByLength(["hello", "world", "JS"]);
// {
//   2: ["JS"],
//   5: ["hello", "world"]
// }

groupWordsByLength(["a", "b", "ab"]);
// {
//   1: ["a", "b"],
//   2: ["ab"]
// }

groupWordsByLength([]);
// {}
*/

function groupWordsByLength(words) {
    const groupedWords = {};
    for (const word of words) {
        const length = word.length;
        if (!groupedWords[length]) {
            groupedWords[length] = [];
        }
        groupedWords[length].push(word);
    }
    return groupedWords;
}
console.log(groupWordsByLength(["cat", "dog", "apple", "hi", "banana"]));
console.log(groupWordsByLength(["hello", "world", "JS"]));
console.log(groupWordsByLength(["a", "b", "ab"]));
console.log(groupWordsByLength([]));