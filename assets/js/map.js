
// ==========================================
// CONFIGURACION DEL MAPA
// ==========================================

var map = L.map('map', {
    center: [-12.024095, -76.894398],
    zoom: 13,
    minZoom: 10,
    maxZoom: 20
});

// ==========================================
// MAPAS BASE
// ==========================================

// OPENSTREETMAP
var basemapOSM = L.tileLayer(
    'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19
    }
);

// GOOGLE SATELLITE
var googleSat = L.tileLayer(
    'https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',
    {
        maxZoom: 20,
        subdomains: ['mt0', 'mt1', 'mt2', 'mt3']
    }
);

// ORTOFOTO IGN
var ortofoto = L.tileLayer.wms(
    'https://www.idep.gob.pe/geoportal/services/IMAGENES/IMAGEN_DRONE/MapServer/WMSServer',
    {
        layers: '0',
        format: 'image/png',
        transparent: true,
        version: '1.3.0',
        attribution: 'IGN - Perú'
    }
);

// MAPA BASE INICIAL
basemapOSM.addTo(map);



// ==========================================
// CONTROL DE MAPAS BASE
// ==========================================

var baseMaps = {
    "OSM": basemapOSM,
    "Satellite": googleSat,
    "Ortofoto": ortofoto
};

// ==========================================
// CONEXION CON GEOSERVER - POSTGIS
// ==========================================

var wmsURL = 'http://localhost:8080/geoserver/webate/wms';

// COLEGIOS
var colegios = L.tileLayer.wms(wmsURL, {
    layers: 'webate:colegios',
    format: 'image/png',
    transparent: true,
    version: '1.1.0'
});

// COMISARIAS
var comisarias = L.tileLayer.wms(wmsURL, {
    layers: 'webate:comisarias',
    format: 'image/png',
    transparent: true,
    version: '1.1.0'
});

// HOSPITALES
var hospitales = L.tileLayer.wms(wmsURL, {
    layers: 'webate:hospitales',
    format: 'image/png',
    transparent: true,
    version: '1.1.0'
});

// INDUSTRIAS
var industrias = L.tileLayer.wms(wmsURL, {
    layers: 'webate:industrias',
    format: 'image/png',
    transparent: true,
    version: '1.1.0'
});

// MERCADOS
var mercados = L.tileLayer.wms(wmsURL, {
    layers: 'webate:mercados',
    format: 'image/png',
    transparent: true,
    version: '1.1.0'
});

// PARADEROS DE BUSES
var paraderodebuses = L.tileLayer.wms(wmsURL, {
    layers: 'webate:paraderodebuses',
    format: 'image/png',
    transparent: true,
    version: '1.1.0'
});



// ==========================================
// ESCALA DEL MAPA
// ==========================================

L.control.scale({
    imperial: false
}).addTo(map);



// ==========================================
// CONEXION DEL PANEL LATERAL CON LAS CAPAS
// ==========================================

var controlesCapas = [
    { id: 'chkColegios', capa: colegios },
    { id: 'chkComisarias', capa: comisarias },
    { id: 'chkHospitales', capa: hospitales },
    { id: 'chkIndustrias', capa: industrias },
    { id: 'chkMercados', capa: mercados },
    { id: 'chkBuses', capa: paraderodebuses }
];

controlesCapas.forEach(function(item) {

    var checkbox = document.getElementById(item.id);

    checkbox.addEventListener('change', function() {

        if (this.checked) {
            map.addLayer(item.capa);
        } else {
            map.removeLayer(item.capa);
        }

    });

});


// ==========================================
// CONTROL DE MAPAS BASE DESDE PANEL LATERAL
// ==========================================

var controlesMapasBase = [
    { id: 'baseOSM', capa: basemapOSM },
    { id: 'baseSatellite', capa: googleSat },
    { id: 'baseOrtofoto', capa: ortofoto }
];

controlesMapasBase.forEach(function(item) {

    var radio = document.getElementById(item.id);

    radio.addEventListener('change', function() {

        if (this.checked) {

            controlesMapasBase.forEach(function(base) {
                map.removeLayer(base.capa);
            });

            map.addLayer(item.capa);
        }

    });

});

