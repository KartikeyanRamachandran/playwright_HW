
//function for Example 1 & 2
function findLengthofLastWord(example,inputString){
let convertedToArray = inputString.trim().split(" ")
console.log(`${example} Result`);
console.log(`The last word is "${convertedToArray[(convertedToArray.length-1)]}" with length ${(convertedToArray[(convertedToArray.length-1)]).length}.`)
}

//function for Example 3

//Example 1
findLengthofLastWord("Example 1","Hello World")

//Example 2
findLengthofLastWord("Example 2"," fly me to the moon ")


// let word1 = 'listen', word2 = 'silent', count = 0

// if(word1.length === word2.length){

// let processedWord1 = word1.split("").sort().join("")
// let processedWord2 = word2.split("").sort().join("")
// if(processedWord1 === processedWord2){
    
//     console.log(true)
// }else{
//     console.log(false)
// }
// }else{
//     console.log(false)
// }


function checkAnagram(inputWord1, inputWord2){

    return new Promise((reslove,reject) => {
        if(inputWord1.length === inputWord2.length){
        let processedWord1 = inputWord1.split("").sort().join("");
        let processedWord2 = inputWord2.split("").sort().join("");        
        if(processedWord1 === processedWord2){
            reslove(`Given word "${inputWord1}" and "${inputWord2}" are Anagrams`)
        }else{
            reject(`Given word "${inputWord1}" and "${inputWord2}" are not Anagrams`)
        }
        }else{
            reject(`Length for each word "${inputWord1}" and "${inputWord2}" not equal, Hence, the words are not anagrams.`)
        }
    });
        
}

async function  verifyAnagrams(input1,input2) {

    try {
        const printResult = await checkAnagram(input1,input2)
        console.log(printResult);
        
    } catch (error) {
        console.log(error);
    }
    
}

//not anagram due to length
verifyAnagrams('sint','listen')

//not anagram same length and diffrent word
verifyAnagrams('hello','world')

//word is anagram
verifyAnagrams('listen','silent')