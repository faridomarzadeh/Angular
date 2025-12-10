const api_key = "fabf1d217697cd1491d18d022f261359";
const url = "http://api.openweathermap.org/data/2.5/forecast";

//SERVICES
weatherApp.service("cityService", function () {
  var self = this;
  self.city = "";
});

weatherApp.service("weatherService", [
  "$resource",
  function ($resource) {
    this.GetWeather = function (city, cnt) {
      var weatherAPI = $resource(
        url,
        { callback: "JSON_CALLBACK" },
        { get: { method: "JSONP" } }
      );

      return weatherAPI.get({
        q: city,
        cnt: cnt,
        appid: api_key,
      });
    };
  },
]);
