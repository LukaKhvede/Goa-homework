
function removeDuplicates(arr) {
    let newArr = [];

    for (let i = 0; i < arr.length; i++) {
        if (!newArr.includes(arr[i])) {
            newArr.push(arr[i]);
        }
    }

    return newArr;
}

console.log(removeDuplicates([1, 2, 2, 3, 1, 4]));
// [1, 2, 3, 4]

//3

function capitalizeWord(word) {
    return word[0].toUpperCase() + word.slice(1);
}

console.log(capitalizeWord("javascript"));
// Javascript

//4

function countWords(sentence) {
    sentence = sentence.trim();

    if (sentence === "") {
        return 0;
    }

    let words = sentence.split(" ");

    let newArr = [];

    for (let i = 0; i < words.length; i++) {
        if (words[i] !== "") {
            newArr.push(words[i]);
        }
    }

    return newArr.length;
}

console.log(countWords("  გამარჯობა   სამყარო  "));

//5

function chunkArray(arr, size) {
    let newArr = [];

    for (let i = 0; i < arr.length; i += size) {
        let chunk = arr.slice(i, i + size);
        newArr.push(chunk);
    }

    return newArr;
}

console.log(chunkArray([1, 2, 3, 4, 5], 2));
// [[1, 2], [3, 4], [5]]
//6

function range(start, end, step = 1) {
    let arr = [];

    for (let i = start; i <= end; i += step) {
        arr.push(i);
    }

    return arr;
}

console.log(range(1, 5, 2));
// [1, 3, 5]

console.log(range(1, 5));
// [1, 2, 3, 4, 5]
//7

function flattenArray(nestedArr) {
    let newArr = [];

    for (let i = 0; i < nestedArr.length; i++) {
        if (Array.isArray(nestedArr[i])) {
            newArr = newArr.concat(flattenArray(nestedArr[i]));
        } else {
            newArr.push(nestedArr[i]);
        }
    }

    return newArr;
}

console.log(flattenArray([1, [2, [3, 4]], 5]));
// [1, 2, 3, 4, 5]

