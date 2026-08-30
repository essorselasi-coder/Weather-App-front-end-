
/* 
   WEATHER APP - JAVASCRIPT
   Version 1: Sample Data
*/



//   1. GET ELEMENTS FROM HTML

// Search form
const searchForm = document.getElementById("search-form");

// City input
const cityInput = document.getElementById("city-input");

// Search button
const searchButton = document.getElementById("search-button");

// Error message
const errorMessage = document.getElementById("error-message");

// Loading message
const loadingMessage = document.getElementById("loading-message");

// Weather section
const weatherSection = document.getElementById("weather-section");

// City name
const cityName = document.getElementById("city-name");

// Country name
const countryName = document.getElementById("country-name");

// Weather icon
const weatherIcon = document.getElementById("weather-icon");

// Temperature
const temperature = document.getElementById("temperature");

// Weather description
const weatherDescription =
    document.getElementById("weather-description");

// Feels like
const feelsLike = document.getElementById("feels-like");

// Humidity
const humidity = document.getElementById("humidity");

// Wind speed
const windSpeed = document.getElementById("wind-speed");

// Pressure
const pressure = document.getElementById("pressure");

// Recent searches list
const recentSearchList =
    document.getElementById("recent-search-list");






const sampleWeather = {
    city: "Accra",
    country: "Ghana",
    temperature: 28,
    feelsLike: 30,
    humidity: 78,
    windSpeed: 14,
    pressure: 1012,
    description: "Partly cloudy",
    icon: "https://openweathermap.org/img/wn/02d@2x.png"
};



// 3. DISPLAY WEATHER


function displayWeather(weather) {

    // Put city name into the HTML
    cityName.textContent = weather.city;

    // Put country name into the HTML
    countryName.textContent = weather.country;

    // Put temperature into the HTML
    temperature.textContent = `${weather.temperature}°C`;

    // Put weather description into the HTML
    weatherDescription.textContent = weather.description;

    // Put weather icon into the image
    weatherIcon.src = weather.icon;

    // Put accessible description on the image
    weatherIcon.alt = weather.description;

    // Put "feels like" temperature into the HTML
    feelsLike.textContent = `${weather.feelsLike}°C`;

    // Put humidity into the HTML
    humidity.textContent = `${weather.humidity}%`;

    // Put wind speed into the HTML
    windSpeed.textContent = `${weather.windSpeed} km/h`;

    // Put pressure into the HTML
    pressure.textContent = `${weather.pressure} hPa`;


    // Show the weather section
    weatherSection.hidden = false;

    // Hide the error message
    errorMessage.hidden = true;
}



  // 4. SHOW LOADING MESSAGE


function showLoading() {

    // Show loading message
    loadingMessage.hidden = false;

    // Hide weather information
    weatherSection.hidden = true;

    // Hide error message
    errorMessage.hidden = true;
}



//   5. HIDE LOADING MESSAGE


function hideLoading() {

    loadingMessage.hidden = true;
}



   //6. SHOW ERROR MESSAGE


function showError() {

    // Show error
    errorMessage.hidden = false;

    // Hide weather
    weatherSection.hidden = true;
}


/* =========================================
   7. RECENT SEARCHES
========================================= */

let recentSearches = [];



   //8. ADD CITY TO RECENT SEARCHES


function addRecentSearch(city) {

    // Add city to the beginning of the array
    recentSearches.unshift(city);

    // Remove duplicate cities
    recentSearches = [...new Set(recentSearches)];

    // Keep only the latest five searches
    recentSearches = recentSearches.slice(0, 5);

    // Display recent searches
    displayRecentSearches();
}



  // 9. DISPLAY RECENT SEARCHES


function displayRecentSearches() {

    // Clear the existing list
    recentSearchList.innerHTML = "";

    // Loop through recent searches
    recentSearches.forEach(function (city) {

        // Create a new list item
        const listItem = document.createElement("li");

        // Put city name inside the list item
        listItem.textContent = city;

        // Add click event to the city
        listItem.addEventListener("click", function () {

            cityInput.value = city;

            handleSearch(city);

        });

        // Add list item to the HTML
        recentSearchList.appendChild(listItem);
    });
}


//   10. HANDLE SEARCH


function handleSearch(city) {

    // Remove extra spaces
    city = city.trim();

    // If nothing was entered
    if (city === "") {

        showError();

        return;
    }


    // Show loading
    showLoading();


    // Simulate API delay
    setTimeout(function () {

        // For now, display sample weather
        displayWeather({
            ...sampleWeather,
            city: city
        });

        // Hide loading message
        hideLoading();

        // Add city to recent searches
        addRecentSearch(city);

    }, 1000);
}



//   11. FORM SUBMISSION

searchForm.addEventListener("submit", function (event) {

    // Stop the browser from refreshing the page
    event.preventDefault();

    // Get city from input
    const city = cityInput.value;

    // Search for city
    handleSearch(city);

});



   // DISPLAY INITIAL WEATHER


displayWeather(sampleWeather);








