var wms_layers = [];

var lyr_BGtopoVJrasterv300_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://kade.si/cgi-bin/mapserv?serv...etCapabilities",
                              attributions: ' ',
                              params: {
                                "LAYERS": "BGtopoVJ-raster-v3.00",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'BGtopoVJ-raster-v3.00',
                            popuplayertitle: 'BGtopoVJ-raster-v3.00',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_BGtopoVJrasterv300_0, 0]);
var lyr_ETK15000_1 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://kade.si/cgi-bin/mapserv?serv...etCapabilities",
                              attributions: ' ',
                              params: {
                                "LAYERS": "ETK-1-5000",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'ETK-1-5000',
                            popuplayertitle: 'ETK-1-5000',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_ETK15000_1, 0]);
var lyr_orthophotoBG2024_2 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://kade.si/cgi-bin/mapserv?serv...etCapabilities",
                              attributions: ' ',
                              params: {
                                "LAYERS": "orthophoto-BG-2024",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'orthophoto-BG-2024',
                            popuplayertitle: 'orthophoto-BG-2024',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_orthophotoBG2024_2, 0]);

        var lyr_GoogleMaps_3 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleTerrainHybrid_4 = new ol.layer.Tile({
            'title': 'Google Terrain Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OpenStreetMap_5 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_EsriTopographic_6 = new ol.layer.Tile({
            'title': 'Esri Topographic',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/arcgis/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var lyr_OpenStreetMapWMSbyterrestris_7 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://ows.terrestris.de/osm/service",
                              attributions: ' ',
                              params: {
                                "LAYERS": "OSM-WMS",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'OpenStreetMap WMS - by terrestris',
                            popuplayertitle: 'OpenStreetMap WMS - by terrestris',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_OpenStreetMapWMSbyterrestris_7, 0]);
var format_A_BgDistrict_8 = new ol.format.GeoJSON();
var features_A_BgDistrict_8 = format_A_BgDistrict_8.readFeatures(json_A_BgDistrict_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_A_BgDistrict_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_A_BgDistrict_8.addFeatures(features_A_BgDistrict_8);
var lyr_A_BgDistrict_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_A_BgDistrict_8, 
                style: style_A_BgDistrict_8,
                popuplayertitle: 'A_BgDistrict',
                interactive: true,
                title: '<img src="styles/legend/A_BgDistrict_8.png" /> A_BgDistrict'
            });
var format_H_BgRiver_9 = new ol.format.GeoJSON();
var features_H_BgRiver_9 = format_H_BgRiver_9.readFeatures(json_H_BgRiver_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_H_BgRiver_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_H_BgRiver_9.addFeatures(features_H_BgRiver_9);
var lyr_H_BgRiver_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_H_BgRiver_9, 
                style: style_H_BgRiver_9,
                popuplayertitle: 'H_BgRiver',
                interactive: true,
                title: '<img src="styles/legend/H_BgRiver_9.png" /> H_BgRiver'
            });
var format_H_BgLake_10 = new ol.format.GeoJSON();
var features_H_BgLake_10 = format_H_BgLake_10.readFeatures(json_H_BgLake_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_H_BgLake_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_H_BgLake_10.addFeatures(features_H_BgLake_10);
var lyr_H_BgLake_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_H_BgLake_10, 
                style: style_H_BgLake_10,
                popuplayertitle: 'H_BgLake',
                interactive: true,
                title: '<img src="styles/legend/H_BgLake_10.png" /> H_BgLake'
            });

lyr_BGtopoVJrasterv300_0.setVisible(true);lyr_ETK15000_1.setVisible(true);lyr_orthophotoBG2024_2.setVisible(true);lyr_GoogleMaps_3.setVisible(true);lyr_GoogleTerrainHybrid_4.setVisible(true);lyr_OpenStreetMap_5.setVisible(true);lyr_EsriTopographic_6.setVisible(true);lyr_OpenStreetMapWMSbyterrestris_7.setVisible(true);lyr_A_BgDistrict_8.setVisible(true);lyr_H_BgRiver_9.setVisible(true);lyr_H_BgLake_10.setVisible(true);
var layersList = [lyr_BGtopoVJrasterv300_0,lyr_ETK15000_1,lyr_orthophotoBG2024_2,lyr_GoogleMaps_3,lyr_GoogleTerrainHybrid_4,lyr_OpenStreetMap_5,lyr_EsriTopographic_6,lyr_OpenStreetMapWMSbyterrestris_7,lyr_A_BgDistrict_8,lyr_H_BgRiver_9,lyr_H_BgLake_10];
lyr_A_BgDistrict_8.set('fieldAliases', {'Name_bg': 'Name_bg', 'Name_en': 'Name_en', 'EKATTE': 'EKATTE', 'District_c': 'District_c', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_H_BgRiver_9.set('fieldAliases', {'OID_': 'OID_', 'TYPE': 'TYPE', 'Descr_bg': 'Descr_bg', 'Descr_en': 'Descr_en', 'Name_bg': 'Name_bg', 'Name_en': 'Name_en', 'Name_bg2': 'Name_bg2', 'Name_bg3': 'Name_bg3', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_H_BgLake_10.set('fieldAliases', {'Name_bg': 'Name_bg', 'Name_en': 'Name_en', 'Descr_bg': 'Descr_bg', 'Descr_en': 'Descr_en', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_A_BgDistrict_8.set('fieldImages', {'Name_bg': 'TextEdit', 'Name_en': 'TextEdit', 'EKATTE': 'TextEdit', 'District_c': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_H_BgRiver_9.set('fieldImages', {'OID_': 'TextEdit', 'TYPE': 'TextEdit', 'Descr_bg': 'TextEdit', 'Descr_en': 'TextEdit', 'Name_bg': 'TextEdit', 'Name_en': 'TextEdit', 'Name_bg2': 'TextEdit', 'Name_bg3': 'TextEdit', 'SHAPE_Leng': 'TextEdit', });
lyr_H_BgLake_10.set('fieldImages', {'Name_bg': 'TextEdit', 'Name_en': 'TextEdit', 'Descr_bg': 'TextEdit', 'Descr_en': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_A_BgDistrict_8.set('fieldLabels', {'Name_bg': 'no label', 'Name_en': 'no label', 'EKATTE': 'no label', 'District_c': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_H_BgRiver_9.set('fieldLabels', {'OID_': 'no label', 'TYPE': 'no label', 'Descr_bg': 'no label', 'Descr_en': 'no label', 'Name_bg': 'no label', 'Name_en': 'no label', 'Name_bg2': 'no label', 'Name_bg3': 'no label', 'SHAPE_Leng': 'no label', });
lyr_H_BgLake_10.set('fieldLabels', {'Name_bg': 'no label', 'Name_en': 'no label', 'Descr_bg': 'no label', 'Descr_en': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_H_BgLake_10.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});