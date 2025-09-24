ol.proj.proj4.register(proj4);
//ol.proj.get("").setExtent([98.244956, 2.302180, 99.350764, 2.944409]);
var wms_layers = [];

var format_PELABUHAN_PT_50K_0 = new ol.format.GeoJSON();
var features_PELABUHAN_PT_50K_0 = format_PELABUHAN_PT_50K_0.readFeatures(json_PELABUHAN_PT_50K_0, 
            {dataProjection: 'EPSG:4326', featureProjection: ''});
var jsonSource_PELABUHAN_PT_50K_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PELABUHAN_PT_50K_0.addFeatures(features_PELABUHAN_PT_50K_0);
var lyr_PELABUHAN_PT_50K_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PELABUHAN_PT_50K_0, 
                style: style_PELABUHAN_PT_50K_0,
                popuplayertitle: 'PELABUHAN_PT_50K',
                interactive: true,
                title: '<img src="styles/legend/PELABUHAN_PT_50K_0.png" /> PELABUHAN_PT_50K'
            });

lyr_PELABUHAN_PT_50K_0.setVisible(true);
var layersList = [lyr_PELABUHAN_PT_50K_0];
lyr_PELABUHAN_PT_50K_0.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'ADMPEL': 'ADMPEL', 'JNSPEL': 'JNSPEL', 'FGSPEL': 'FGSPEL', 'PJAPEL': 'PJAPEL', 'LAMPEL': 'LAMPEL', 'STUPEL': 'STUPEL', 'KONKON': 'KONKON', 'LUAS': 'LUAS', 'KMXPEL': 'KMXPEL', 'KMNPEL': 'KMNPEL', 'STPPEL': 'STPPEL', 'SRPPEL': 'SRPPEL', 'ALJPEL': 'ALJPEL', 'REMARK': 'REMARK', 'KLSPEL': 'KLSPEL', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KODPEL': 'KODPEL', });
lyr_PELABUHAN_PT_50K_0.set('fieldImages', {'NAMOBJ': '', 'FCODE': '', 'ADMPEL': '', 'JNSPEL': '', 'FGSPEL': '', 'PJAPEL': '', 'LAMPEL': '', 'STUPEL': '', 'KONKON': '', 'LUAS': '', 'KMXPEL': '', 'KMNPEL': '', 'STPPEL': '', 'SRPPEL': '', 'ALJPEL': '', 'REMARK': '', 'KLSPEL': '', 'SRS_ID': '', 'LCODE': '', 'METADATA': '', 'KODPEL': '', });
lyr_PELABUHAN_PT_50K_0.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'ADMPEL': 'no label', 'JNSPEL': 'no label', 'FGSPEL': 'no label', 'PJAPEL': 'no label', 'LAMPEL': 'no label', 'STUPEL': 'no label', 'KONKON': 'no label', 'LUAS': 'no label', 'KMXPEL': 'no label', 'KMNPEL': 'no label', 'STPPEL': 'no label', 'SRPPEL': 'no label', 'ALJPEL': 'no label', 'REMARK': 'no label', 'KLSPEL': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KODPEL': 'no label', });
lyr_PELABUHAN_PT_50K_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});