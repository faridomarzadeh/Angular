var weatherApp = angular.module("weatherApp", ["ngRoute", "ngResource"]);

//DIRECTIVES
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
