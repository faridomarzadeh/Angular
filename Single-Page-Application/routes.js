//ROUTES

weatherApp.config(function ($routeProvider) {
  $routeProvider
    .when("/", {
      templateUrl: "pages/home.htm",
      controller: "homeController",
    })
    .when("/forecast", {
      templateUrl: "pages/forecast.htm",
      controller: "forecastController",
    })
    .when("/forecast/:nums", {
      templateUrl: "pages/forecast.htm",
      controller: "forecastController",
    });
});
