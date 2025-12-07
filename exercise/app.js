var myApp = angular.module("myApp", ["ngRoute"]);

myApp.config(function ($routeProvider) {
  $routeProvider
    .when("/", {
      templateUrl: "pages/main.html",
      controller: "mainController",
    })
    .when("/second", {
      templateUrl: "pages/second.html",
      controller: "secondController",
    })
    .when("/second/:num", {
      templateUrl: "pages/second.html",
      controller: "secondController",
    });
});

myApp.controller("mainController", [
  "$scope",
  "$log",
  function ($scope, $log) {
    $scope.people = [
      {
        name: "Doe, John",
        address: "1234, Main street",
        city: "Toronto",
        state: "Ontario",
        zip: "1A1 1A1",
      },
      {
        name: "Johnson, Kevin",
        address: "321 Second Avenue",
        city: "Kitchener",
        state: "Ontario",
        zip: "1B1 1B1",
      },
      {
        name: "Thomas, James",
        address: "369, Third St.",
        city: "Montreal",
        state: "Quebce",
        zip: "3F3 8C5",
      },
    ];

    $scope.formattedAddress = function (person) {
      return (
        person.address +
        ", " +
        person.city +
        ", " +
        person.state +
        ", " +
        person.zip
      );
    };
  },
]);

myApp.controller("secondController", [
  "$scope",
  "$log",
  "$routeParams",
  function ($scope, $log, $routeParams) {},
]);

myApp.directive("searchResult", function () {
  return {
    restrict: "AECM", //A: attribute, E: element, C: class, M:comment
    templateUrl: "directives/searchresult.html",
    replace: true,
    scope: {
      personObject: "=",
      formattedAddressFunction: "&",
    },
    link: function (scope, elements, attr) {
      console.log("Post Linking ...");
      console.log(scope);
      console.log(elements.html());
    },
    transclude: true,
  };
});
