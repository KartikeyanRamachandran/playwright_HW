let companies = ["tcs", "cts", "wipro","techM",'LNT Mintree']
console.log(companies)


// push() - Adds element at the end of array
console.log("=============== Adds element at the end of array ===============");

let inputArray = [2,4,7,33,7,77,99,101,6,9]
console.log("Array Size after push",inputArray.push(5));
console.log(inputArray)

//pop() - Removes last element from array
let removedValue = inputArray.pop()
console.log(`Removed value from the array is "${removedValue}"`);
console.log(inputArray);

//shift() - Removes first element from array
let RemoveFirstElement = inputArray.shift()
console.log(`Removed value from the array is "${RemoveFirstElement}"`);
console.log(inputArray);

//unshift() - Adds element at the beginning
console.log("Array Size after push",inputArray.unshift(5,'newElement'));
console.log(inputArray)

//includes()- Checks whether element exists
console.log(`Is the number present in Array :: ${inputArray.includes(7)}`)

// indexOf()- Returns index position of element
console.log(`Index of the element :: ${inputArray.indexOf(33)}`)

// join() - Converts array into string
let stringArray = ['Welcome','to','Playwright', 'learning', 'program']
let stringValue = stringArray.join(' ')
console.log(stringArray);
console.log(stringValue);

// reverse() - Reverses the array
console.log(`Array before reverse : ${inputArray}`)
console.log(`Array after reverse : ${inputArray.reverse()}`)

//sort() - Sorts array elements
let inputArray2 = [9,6,101,99,77,7,33,17,4]
console.log(inputArray2.sort((a,b)=>a-b))

//slice() - Returns selected elements without changing original array
console.log(inputArray.slice(3,5));

//splice() - Adds or removes elements from array
console.log(`Current Array ${inputArray}`);

let newArray = inputArray.splice(2,4)
console.log(newArray)