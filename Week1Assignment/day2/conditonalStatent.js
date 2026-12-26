function launchBrowser(browserName){
    console.log("__________ Function with if condtion executed _______________")
    if (browserName === 'chrome') {
        console.log("Browser Chrome launched...!");
        
    } else {
        console.log("Browser Chrome Not installed...!");
    }

}
// function with switch

function runTests(testType){
    console.log("__________ Function with switch condtion executed _______________")
    switch (testType) {

                case 'sanity':
            console.log("Sanity cases selected and executed..!");
            break;

                    case 'regression':
                console.log("Regression cases selected and executed..!");
            break;
    
        default:
            console.log("Smoke cases selected and executed..!");

            break;
    }
}


/// Call function

runTests('smoke')
launchBrowser('chrome')
