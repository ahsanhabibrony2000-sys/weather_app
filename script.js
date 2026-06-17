const apiKey = "444df692aaef40ca22847e2cd177ab4b"; // replace with your key
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value;
  getWeather(city);
});

function getWeather(city) {
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(response => response.json())
    .then(data => {
      document.getElementById("temperature").innerText = data.main.temp + "°C";
      document.getElementById("city").innerText = data.name;
      document.getElementById("condition").innerText = data.weather[0].description;

      const now = new Date();
      document.getElementById("timeDate").innerText = now.toLocaleString();
    })
    .catch(error => {
      alert("City not found!");
    });
}
