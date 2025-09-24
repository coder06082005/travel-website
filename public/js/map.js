  // Create a map
  const map = new ol.Map({
    target: 'map', // the id of the div
    layers: [
      new ol.layer.Tile({
        source: new ol.source.OSM() // OpenStreetMap layer
      })
    ],
    view: new ol.View({
      center: ol.proj.fromLonLat([77.2090, 28.6139]), // Longitude, Latitude (New Delhi example)
      zoom: 9
    })
  });

  // Optional: Add a marker
  const marker = new ol.Feature({
    geometry: new ol.geom.Point(
      ol.proj.fromLonLat([77.2090, 28.6139])
    )
  });

  const vectorSource = new ol.source.Vector({
    features: [marker],
  });

  const markerVectorLayer = new ol.layer.Vector({
    source: vectorSource,
  });

  map.addLayer(markerVectorLayer);

