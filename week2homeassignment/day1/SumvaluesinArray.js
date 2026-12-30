let input = [45, 12, 89, 23, 67, 34, 91, 56, 8, 72, 'w']

function SumofElement(inputArray){
let resultValue = 0, count = 0
for (let i = 0; i < inputArray.length; i++) {
    if(typeof inputArray[i] == "number"){
               
        resultValue = resultValue + inputArray[i]
        
    }
}
console.log(resultValue);
}

SumofElement(input)
