function onClickedEstimatePrice() {
  console.log("Estimate price button clicked");

  var sqft = document.getElementById("uiSqft");
  var bhk = document.getElementById("uiBHK");
  var bath = document.getElementById("uiBathrooms");
  var location = document.getElementById("uiLocations");
  var estPrice = document.getElementById("uiEstimatedPrice");

  // var url = "http://127.0.0.1:5000/predict_home_price";
  var url = "/api/predict_home_price";
  
  $.post(url, {
    total_sqft: parseFloat(sqft.value),
    bhk: parseInt(bhk.value),
    bath: parseInt(bath.value),
    location: location.value
  }, function (data, status) {
    estPrice.innerHTML = "<h2>" + data.estimated_price + " Lakh</h2>";
  });
}

function onPageLoad() {
  console.log("document loaded");

  // var url = "http://127.0.0.1:5000/get_location_names";
  var url = "/api/get_location_names";

  $.get(url, function (data, status) {
    if (data) {
      var locations = data.locations;
      var uiLocations = document.getElementById("uiLocations");
      $('#uiLocations').empty();
      $('#uiLocations').append(new Option("Choose a Location", "", true, true));

      for (var i in locations) {
        var opt = new Option(locations[i]);
        $('#uiLocations').append(opt);
      }
    }
  });
}

window.onload = onPageLoad;
