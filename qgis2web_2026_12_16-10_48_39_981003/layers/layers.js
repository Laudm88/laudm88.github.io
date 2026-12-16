var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Comunidadesautnomas_1 = new ol.format.GeoJSON();
var features_Comunidadesautnomas_1 = format_Comunidadesautnomas_1.readFeatures(json_Comunidadesautnomas_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Comunidadesautnomas_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Comunidadesautnomas_1.addFeatures(features_Comunidadesautnomas_1);
var lyr_Comunidadesautnomas_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Comunidadesautnomas_1, 
                style: style_Comunidadesautnomas_1,
                popuplayertitle: 'Comunidades autónomas',
                interactive: false,
                title: '<img src="styles/legend/Comunidadesautnomas_1.png" /> Comunidades autónomas'
            });
var format_Parquesnacionales_2 = new ol.format.GeoJSON();
var features_Parquesnacionales_2 = format_Parquesnacionales_2.readFeatures(json_Parquesnacionales_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Parquesnacionales_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Parquesnacionales_2.addFeatures(features_Parquesnacionales_2);
var lyr_Parquesnacionales_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Parquesnacionales_2, 
                style: style_Parquesnacionales_2,
                popuplayertitle: 'Parques nacionales',
                interactive: false,
                title: '<img src="styles/legend/Parquesnacionales_2.png" /> Parques nacionales'
            });
var format_Ros_3 = new ol.format.GeoJSON();
var features_Ros_3 = format_Ros_3.readFeatures(json_Ros_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Ros_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Ros_3.addFeatures(features_Ros_3);
var lyr_Ros_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Ros_3, 
                style: style_Ros_3,
                popuplayertitle: 'Ríos',
                interactive: true,
                title: '<img src="styles/legend/Ros_3.png" /> Ríos'
            });
var group_Originales = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Originales'});
var group_Editadas = new ol.layer.Group({
                                layers: [lyr_Comunidadesautnomas_1,lyr_Parquesnacionales_2,lyr_Ros_3,],
                                fold: 'open',
                                title: 'Editadas'});

lyr_OSMStandard_0.setVisible(true);lyr_Comunidadesautnomas_1.setVisible(true);lyr_Parquesnacionales_2.setVisible(true);lyr_Ros_3.setVisible(true);
var layersList = [lyr_OSMStandard_0,group_Editadas];
lyr_Comunidadesautnomas_1.set('fieldAliases', {'ID': 'ID', 'TIPO_0101': 'TIPO_0101', 'CODIGO_INE': 'CODIGO_INE', 'ETIQUETA': 'ETIQUETA', 'COD_INE': 'COD_INE', 'TOT_FOR': 'TOT_FOR', 'ARB': 'ARB', 'NO_ARB': 'NO_ARB', });
lyr_Parquesnacionales_2.set('fieldAliases', {'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Declaracio': 'Declaracio', 'Reclasific': 'Reclasific', 'Ampliacion': 'Ampliacion', 'Fecha de d': 'Fecha de d', 'Modificaci': 'Modificaci', });
lyr_Ros_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Texto': 'Texto', 'Longitud': 'Longitud', 'Categoria': 'Categoria', 'Imagen': 'Imagen', 'Shape_Leng': 'Shape_Leng', });
lyr_Comunidadesautnomas_1.set('fieldImages', {'ID': 'TextEdit', 'TIPO_0101': 'TextEdit', 'CODIGO_INE': 'TextEdit', 'ETIQUETA': 'TextEdit', 'COD_INE': 'Range', 'TOT_FOR': 'TextEdit', 'ARB': 'TextEdit', 'NO_ARB': 'TextEdit', });
lyr_Parquesnacionales_2.set('fieldImages', {'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', 'Declaracio': 'TextEdit', 'Reclasific': 'TextEdit', 'Ampliacion': 'TextEdit', 'Fecha de d': 'TextEdit', 'Modificaci': 'TextEdit', });
lyr_Ros_3.set('fieldImages', {'OBJECTID': 'Range', 'Texto': 'TextEdit', 'Longitud': 'Range', 'Categoria': 'TextEdit', 'Imagen': 'ExternalResource', 'Shape_Leng': 'TextEdit', });
lyr_Comunidadesautnomas_1.set('fieldLabels', {'ID': 'inline label - always visible', 'TIPO_0101': 'no label', 'CODIGO_INE': 'no label', 'ETIQUETA': 'inline label - always visible', 'COD_INE': 'no label', 'TOT_FOR': 'no label', 'ARB': 'no label', 'NO_ARB': 'no label', });
lyr_Parquesnacionales_2.set('fieldLabels', {'Name': 'inline label - always visible', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Declaracio': 'no label', 'Reclasific': 'no label', 'Ampliacion': 'no label', 'Fecha de d': 'no label', 'Modificaci': 'no label', });
lyr_Ros_3.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'Texto': 'hidden field', 'Longitud': 'header label - visible with data', 'Categoria': 'no label', 'Imagen': 'header label - always visible', 'Shape_Leng': 'no label', });
lyr_Ros_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});