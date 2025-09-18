require([
      "esri/WebScene",
      "esri/views/SceneView",
      "esri/layers/FeatureLayer",
      "esri/Camera",
      "dojo/domReady!"
    ], function(WebScene, SceneView, FeatureLayer, Camera) {

  var camera = new Camera({
        position: [
          -87.61756859828682, // lon
          41.872811674566094, // lat
          30000// elevation in meters
        ],
        tilt:0,
        heading: 0
      })

      var camera2 = new Camera({
        position: {
          x: -87.6054124980987,
          y: 41.892036455789636,
          z: 700
        },
        tilt: 80,
        heading: -90
      });
 
      var scene = new WebScene({
        portalItem:{
         id:"d5e4c86957444c11bced2ac91f15e8cf" 
        }
      });

      var view = new SceneView({
        container: "viewDiv",
        map: scene,
		viewingMode:'global'
      });
  
  var neighborhoodLayer = new FeatureLayer({
    url: "https://services8.arcgis.com/NxqmZt019CIOnKfc/arcgis/rest/services/Chicago_Neighborhoods/FeatureServer",
    
  });

  scene.add(neighborhoodLayer);
  
  [chi, town].forEach(function(button) {
      button.style.display = 'flex';
      view.ui.add(button, 'top-right');
    });
    
    town.addEventListener('click', function() {
      view.goTo({
        target:camera2
      });
    });
    
    chi.addEventListener('click', function() {
      view.goTo({
        target:camera
      });
    });

});