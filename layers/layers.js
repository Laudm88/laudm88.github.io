var wms_layers = [];

var format_Comunidadesautnomas_0 = new ol.format.GeoJSON();
var features_Comunidadesautnomas_0 = format_Comunidadesautnomas_0.readFeatures(json_Comunidadesautnomas_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Comunidadesautnomas_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Comunidadesautnomas_0.addFeatures(features_Comunidadesautnomas_0);
var lyr_Comunidadesautnomas_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Comunidadesautnomas_0, 
                style: style_Comunidadesautnomas_0,
                popuplayertitle: 'Comunidades autónomas',
                interactive: true,
                title: '<img src="styles/legend/Comunidadesautnomas_0.png" /> Comunidades autónomas'
            });
var format_Parquesnacionales_1 = new ol.format.GeoJSON();
var features_Parquesnacionales_1 = format_Parquesnacionales_1.readFeatures(json_Parquesnacionales_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Parquesnacionales_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Parquesnacionales_1.addFeatures(features_Parquesnacionales_1);
var lyr_Parquesnacionales_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Parquesnacionales_1, 
                style: style_Parquesnacionales_1,
                popuplayertitle: 'Parques nacionales',
                interactive: false,
                title: '<img src="styles/legend/Parquesnacionales_1.png" /> Parques nacionales'
            });
var format_Ros_2 = new ol.format.GeoJSON();
var features_Ros_2 = format_Ros_2.readFeatures(json_Ros_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Ros_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Ros_2.addFeatures(features_Ros_2);
var lyr_Ros_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Ros_2, 
                style: style_Ros_2,
                popuplayertitle: 'Ríos',
                interactive: true,
                title: '<img src="styles/legend/Ros_2.png" /> Ríos'
            });
var group_Editadas = new ol.layer.Group({
                                layers: [lyr_Comunidadesautnomas_0,lyr_Parquesnacionales_1,lyr_Ros_2,],
                                fold: 'open',
                                title: 'Editadas'});

lyr_Comunidadesautnomas_0.setVisible(true);lyr_Parquesnacionales_1.setVisible(true);lyr_Ros_2.setVisible(true);
var layersList = [group_Editadas];
lyr_Comunidadesautnomas_0.set('fieldAliases', {'ID': 'ID', 'TIPO_0101': 'TIPO_0101', 'CODIGO_INE': 'CODIGO_INE', 'ETIQUETA': 'ETIQUETA', 'COD_INE': 'COD_INE', 'TOT_FOR': 'TOT_FOR', 'ARB': 'ARB', 'NO_ARB': 'NO_ARB', });
lyr_Parquesnacionales_1.set('fieldAliases', {'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Declaracio': 'Declaracio', 'Reclasific': 'Reclasific', 'Ampliacion': 'Ampliacion', 'Fecha de d': 'Fecha de d', 'Modificaci': 'Modificaci', });
lyr_Ros_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Texto': 'Texto', 'Longitud': 'Longitud', 'Categoria': 'Categoria', 'Imagen': 'Imagen', 'Shape_Leng': 'Shape_Leng', });
lyr_Comunidadesautnomas_0.set('fieldImages', {'ID': '', 'TIPO_0101': '', 'CODIGO_INE': '', 'ETIQUETA': '', 'COD_INE': '', 'TOT_FOR': '', 'ARB': '', 'NO_ARB': '', });
lyr_Parquesnacionales_1.set('fieldImages', {'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', 'Declaracio': 'TextEdit', 'Reclasific': 'TextEdit', 'Ampliacion': 'TextEdit', 'Fecha de d': 'TextEdit', 'Modificaci': 'TextEdit', });
lyr_Ros_2.set('fieldImages', {'OBJECTID': 'Range', 'Texto': 'TextEdit', 'Longitud': 'Range', 'Categoria': 'TextEdit', 'Imagen': 'ExternalResource', 'Shape_Leng': 'TextEdit', });
lyr_Comunidadesautnomas_0.set('fieldLabels', {'ID': 'no label', 'TIPO_0101': 'no label', 'CODIGO_INE': 'no label', 'ETIQUETA': 'header label - always visible', 'COD_INE': 'no label', 'TOT_FOR': 'no label', 'ARB': 'no label', 'NO_ARB': 'no label', });
lyr_Parquesnacionales_1.set('fieldLabels', {'Name': 'inline label - always visible', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Declaracio': 'no label', 'Reclasific': 'no label', 'Ampliacion': 'no label', 'Fecha de d': 'no label', 'Modificaci': 'no label', });
lyr_Ros_2.set('fieldLabels', {'OBJECTID': 'no label', 'Texto': 'inline label - visible with data', 'Longitud': 'no label', 'Categoria': 'no label', 'Imagen': 'header label - always visible', 'Shape_Leng': 'no label', });
lyr_Ros_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});