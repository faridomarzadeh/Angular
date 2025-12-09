var weatherApp = angular.module("weatherApp", ["ngRoute", "ngResource"]);
const api_key = "fabf1d217697cd1491d18d022f261359";
const url = "http://api.openweathermap.org/data/2.5/forecast";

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

weatherApp.service("cityService", function () {
  var self = this;
  self.city = "";
});

weatherApp.controller("homeController", [
  "$scope",
  "cityService",
  function ($scope, cityService) {
    $scope.city = cityService.city;
    $scope.$watch("city", function () {
      cityService.city = $scope.city;
    });
  },
]);

weatherApp.controller("forecastController", [
  "$scope",
  "$resource",
  "cityService",
  "$routeParams",
  function ($scope, $resource, cityService, $routeParams) {
    $scope.city = cityService.city;
    $scope.ctn = $routeParams.nums || 2;
    $scope.weatherAPI = $resource(
      url,
      { callback: "JSON_CALLBACK" },
      { get: { method: "JSONP" } }
    );

    $scope.weatherResult = $scope.weatherAPI.get({
      q: $scope.city,
      cnt: $scope.ctn,
      appid: api_key,
    });

    $scope.convertToFahrenheit = function (degk) {
      return Math.round(1.8 * (degk - 273) + 32) + " °F";
    };
    $scope.convertToCelsius = function (degk) {
      return Math.round(degk - 273.15) + " °C";
    };

    $scope.convertToDate = function (dt) {
      return new Date(dt * 1000);
    };
  },
]);

weatherApp.directive("weatherTemperature", function () {
  return {
    restrict: "E",
    templateUrl: "directives/temperature.htm",
    scope: {
      weatherObject: "=",
      convertToFahrenheit: "&",
      convertToDate: "&",
      dateFormat: "@",
    },
    replace: true,
  };
});
