function NumberType(input){

    if (input>0 && input !== 0) {

        console.log(`Give number : ${input} is Positive Number`);
        
    }else if(input<0 && input !== 0){

        console.log(`Give number : ${input} is Negative Number`);

    }else if(input === 0){

        console.log(`Give number : ${input} is Natural Number`);

    }else{

        console.log(`Give value : ${input} is String`);

    }

}

NumberType('vanakkam')
