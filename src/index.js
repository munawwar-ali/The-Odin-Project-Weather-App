export function wheaterAPIcreating() {
  const search = document.getElementById("search-input");
  const cityName = document.querySelector("#city-name");
  const flagImg = document.querySelector("#country-flag");
  const weatherIcon = document.querySelector("#weather-icon");
  const description = document.getElementById("description");
  const temperature = document.getElementById("temp");
  const cloud = document.querySelector("#cloud");
  const humidity = document.querySelector("#humidity");
  const pressure = document.querySelector("#pressure");
  const form = document.querySelector("form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (search.value != "") {
      searchWheater();
    }
  });
  let id = "9505fd1df737e20152fbd78cdb289b6a";
  let url =
    "https://api.openweathermap.org/data/2.5/weather?units=metric&appid=" + id;

  const searchWheater = () => {
    fetch(url + "&q=" + search.value)
      .then((responsive) => responsive.json())
      .then((data) => {
        if (data.cod == 200) {
          cityName.innerText = data.name;
          flagImg.src =
            "https://flagsapi.com/" + data.sys.country + "/shiny/32.png";
          weatherIcon.src =
            "https://openweathermap.org/img/wn/" +
            data.weather[0].icon +
            "@4x.png";
          temperature.innerText = data.main.temp + "°C";
          description.innerText = data.weather[0].description;
          cloud.innerText = data.clouds.all;
          humidity.innerText = data.main.humidity;
          pressure.innerText = data.main.pressure;
        } else {
          alert(
            `${search.value} this place does not exist please search the existing place!`
          );
        }
        search.value = "";
      });
  };
  const initApp = () => {
    search.value = "allahabad";
    searchWheater();
  };
  initApp();
}
