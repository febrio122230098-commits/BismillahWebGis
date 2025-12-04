var wms_layers = [];


        var lyr_ESRI_0 = new ol.layer.Tile({
            'title': 'ESRI',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Peribadatan_1 = new ol.format.GeoJSON();
var features_Peribadatan_1 = format_Peribadatan_1.readFeatures(json_Peribadatan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Peribadatan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Peribadatan_1.addFeatures(features_Peribadatan_1);
var lyr_Peribadatan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Peribadatan_1, 
                style: style_Peribadatan_1,
                popuplayertitle: 'Peribadatan',
                interactive: true,
    title: 'Peribadatan<br />\
    <img src="styles/legend/Peribadatan_1_0.png" /> Gereja<br />\
    <img src="styles/legend/Peribadatan_1_1.png" /> Gereja Katolik Kristus Raja<br />\
    <img src="styles/legend/Peribadatan_1_2.png" /> Masjid<br />\
    <img src="styles/legend/Peribadatan_1_3.png" /> Masjid Agung Al-Furqon<br />\
    <img src="styles/legend/Peribadatan_1_4.png" /> Pura<br />\
    <img src="styles/legend/Peribadatan_1_5.png" /> <br />' });

lyr_ESRI_0.setVisible(true);lyr_Peribadatan_1.setVisible(true);
var layersList = [lyr_ESRI_0,lyr_Peribadatan_1];
lyr_Peribadatan_1.set('fieldAliases', {'JENIS_UTAM': 'JENIS_UTAM', 'JENIS': 'JENIS', 'KEG_OBJ': 'KEG_OBJ', 'TOPONIM': 'TOPONIM', 'SUMBER': 'SUMBER', 'Toponim_1': 'Toponim_1', });
lyr_Peribadatan_1.set('fieldImages', {'JENIS_UTAM': 'TextEdit', 'JENIS': 'TextEdit', 'KEG_OBJ': 'TextEdit', 'TOPONIM': 'TextEdit', 'SUMBER': 'TextEdit', 'Toponim_1': 'TextEdit', });
lyr_Peribadatan_1.set('fieldLabels', {'JENIS_UTAM': 'no label', 'JENIS': 'no label', 'KEG_OBJ': 'no label', 'TOPONIM': 'inline label - visible with data', 'SUMBER': 'no label', 'Toponim_1': 'no label', });
lyr_Peribadatan_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});