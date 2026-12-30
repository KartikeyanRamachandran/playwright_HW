let browser = "Chrome"

function checkBrowserVersion(printBrowserVersion){
    setTimeout(() =>{ printBrowserVersion(browser) }, 2000)
}

function printBrowserVersion(browserVersion){
    console.log(`browser version is ${browserVersion}`)
}

checkBrowserVersion(printBrowserVersion)