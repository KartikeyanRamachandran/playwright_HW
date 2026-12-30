function checkpalindromes(inputString){
    
    let convertToArray = inputString.toLowerCase().split(""), revString =""
    for (let i = convertToArray.length-1; i >= 0 ; i--) {
        revString = revString + convertToArray[i]
    }
    console.log(`Reversed String is ${revString}`);
    
    if (revString.toLowerCase() === inputString.toLowerCase()) {
        console.log(`Given word "${inputString}" is palindromes`);
    } else {
        console.log(`Given word "${inputString}" is not palindromes`);
    }
    

}
checkpalindromes('Malayalam')