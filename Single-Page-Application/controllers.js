//CONTROLLERS
weatherApp.controller("homeController", [
  "$scope",
  "$location",
  "cityService",
  function ($scope, $location, cityService) {
    $scope.city = cityService.city;
    $scope.$watch("city", function () {
      cityService.city = $scope.city;
    });

    $scope.submit = function () {
      $location.path("/forecast");
    };
  },
]);

weatherApp.controller("forecastController", [
  "$scope",
  "$resource",
  "cityService",
  "weatherService",
  "$routeParams",
  function ($scope, $resource, cityService, weatherService, $routeParams) {
    $scope.city = cityService.city;
    $scope.cnt = $routeParams.nums || 2;
    $scope.weatherResult = weatherService.GetWeather($scope.city, $scope.cnt);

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
