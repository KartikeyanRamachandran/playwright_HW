// Declare array variable

let inputArray = ['welcome',31,'TestLeaf','Karthikeyan',31,true]
console.log(`Array Length *** ${inputArray.length}`);


// 1 Use push() to add elements into an array
inputArray.push('newly pushed value')
console.log(`Array Length after push the element *** ${inputArray.length}`);
console.log(inputArray)

// 2 Use pop() to remove the last element
let removedValue = inputArray.pop()
console.log(`Poped value from Current Array *** ${removedValue}`)

// 3 Use shift() to remove the first element
let shitedValue = inputArray.shift()
console.log(`Shifted value from the array is **** ${shitedValue}`);

// 4 Use unshift() to add an element at the beginning
console.log(`Array size after adding new element to the front **** ${inputArray.unshift('Thank you',77)}`);
console.log(inputArray)

// 5 Use includes() to check whether an element exists
let searchElement = 'TestLeaf'
console.log(`Is the element *** ${searchElement} *** is present in the array *** ${inputArray.includes('TestLeaf')}`)

// 6 Use indexOf() to find the position of an element

console.log(`Index of the element is *** ${inputArray.indexOf(31,3)}`);  // searching element using from index

// 7 Use join() to convert array into string
let afterJoin = inputArray.join(" ")
console.log(afterJoin);


// 8 Use reverse() to reverse the array
console.log(inputArray.reverse());

// 9 Use sort() to sort the array
let sortArrayinOrder = [5,664,7,33,22,8,3,90,100]
console.log(sortArrayinOrder.sort((a,b)=>a-b))