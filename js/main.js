

//esriConfig.apiKey = "AAPTa2JYA6FrlSdVptbfEC5qfAQ..saw-C2Uuds8jb1x_zH-m14AJ2xwUj1jQxYuZPylSvT88he2VNw25Zj_0NQwA7obpfaHJOq3NeOvH9ivPy7L1WCI75rioX7A_CmGOHYHAlaY3ZUYhIZ90HuRFEwZ_fx3ELHnKOYdX9wKtk4XVjuV3XHH6dn9_SoTJRWPpfxmNGIST-T55ehV9InlXGF6pp2GBd_z4GyVKJDNxCbj2A6PgOK2KB5f2GKu8vu85omLGXuLWSTCPCBjQYxU.AT1_12dEYBqc";

import { MarkerManager } from "./MarkerManager.js";

// Get the ArcGIS Map component from the DOM
const arcgisMap = document.querySelector("arcgis-map");

// initiating a GraphicsLayer object and asigning it to a constant
const graphicsLayer = new GraphicsLayer();

// Wait until the component's internal MapView is ready
await arcgisMap.viewOnReady();

// Get the underlying MapView
const view = arcgisMap.view;

// Import GraphicsLayer from the currently loaded SDK version
const [GraphicsLayer] = await $arcgis.import([
    "@arcgis/core/layers/GraphicsLayer.js"
]);

// Create a GraphicsLayer
const graphicsLayer = new GraphicsLayer();

// Add the GraphicsLayer to the map
arcgisMap.map.add(graphicsLayer);

// initiating a MarkerManager object and asigning it to a constant
const markerManager = new MarkerManager(view, graphicsLayer);
 
// loading markers to markerManager object
await markerManager.loadMarkers();

// Display all markers
markerManager.addMarkersToMap();

// adding a change event listener to an element
document.getElementById("markers-filter-select").addEventListener("change", async function(){
    // getting value from select element and asigning it to a constant
    const selectedMarkersType = document.getElementById("markers-filter-select").value;

    // removing markers in order to display only filtered markers if necessary
    graphicsLayer.removeAll();

    // adding markers to the map
    markerManager.addMarkersToMap(selectedMarkersType);
})
 