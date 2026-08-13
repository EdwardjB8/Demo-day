// Starting CO2 levels


let bronxCO2 = 425;


let manhattanCO2 = 445;


let brooklynCO2 = 429;


let queensCO2 = 428;

const boroughs = {
    manhattan: {lat: 40.78, lon: -73.97},
    booklyn: {lat: 40.67, lon: -73.94},
    queens: {lat: 40.72, lon: -73.79},
    bronx: {lat: 40.84, lon: -73.86}
}

// Put the starting numbers on the page


document.getElementById("bronx").textContent = bronxCO2;


document.getElementById("manhattan").textContent = manhattanCO2;


document.getElementById("brooklyn").textContent = brooklynCO2;


document.getElementById("queens").textContent = queensCO2;




// Calculate the NYC average


function updateAverage() {


    let average =
        (bronxCO2 +
        manhattanCO2 +
        brooklynCO2 +
        queensCO2) / 4;




    average = Math.round(average);




    document.getElementById("cityAverage").textContent =
        average;




    // Change the NYC status


    if (average >= 450) {


        document.getElementById("cityStatus").textContent =
            "High CO₂ level";


    }


    else if (average >= 430) {


        document.getElementById("cityStatus").textContent =
            "Moderate CO₂ level";


    }


    else {


        document.getElementById("cityStatus").textContent =
            "Lower CO₂ level";


    }


}




// Update the time


function updateTime() {


    let now = new Date();


    let time = now.toLocaleTimeString();


    document.getElementById("lastUpdated").textContent =
        time;


}




// Update the CO2 numbers


async function getairquality(borough) {
    const location = boroughs[borough]
    const url = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${location.lat}&longitude=${location.lon}&current=us_aqi`
    const result = await fetch(url);
    const data = await result.json();

    return data.current.us_aqi
}

async function updateCO2() {
    // Bronx stays around 425 ppm


    bronxCO2 =
        await getairquality("bronx");




    // Manhattan stays between 430 and 460 ppm


    manhattanCO2 =
        await getairquality("manhattan");




    // Brooklyn stays between 428 and 430 ppm


    brooklynCO2 =
        await getairquality("brooklyn");




    // Queens stays around 428 ppm


    queensCO2 =
        await getairquality("queens");




    // Put the new numbers on the page


    document.getElementById("bronx").textContent =
        bronxCO2;


    document.getElementById("manhattan").textContent =
        manhattanCO2;


    document.getElementById("brooklyn").textContent =
        brooklynCO2;


    document.getElementById("queens").textContent =
        queensCO2;




    // Update the average


    updateAverage();




    // Update the time


    updateTime();


}




// How Can I Help button


function showTips(borough) {


    let googleLink =
        "https://www.google.com/search?q=how+to+stop+co2+levels+from+rising+in+nyc";




    window.open(
        googleLink,
        "_blank"
    );


}




// Start the website


updateAverage();


updateTime();




// Update CO2 every 10 seconds


setInterval(
    updateCO2,
    10000
);

