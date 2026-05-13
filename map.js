/* =========================================
   INITIALIZE MAP
========================================= */

const map = L.map("map", {

  zoomControl: true

}).setView([-2.5, 118], 5);

/* =========================================
   TILE LAYER
========================================= */

L.tileLayer(

  "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",

  {
    attribution: "OpenStreetMap"
  }

).addTo(map);

/* =========================================
   HEAT COLOR
========================================= */

function getRiskColor(value) {

  if (value >= 90) {
    return "#ff0033";
  }

  if (value >= 75) {
    return "#ff6600";
  }

  if (value >= 60) {
    return "#ffee00";
  }

  return "#00ff99";

}

/* =========================================
   CREATE PROVINCE MARKERS
========================================= */

provinceData.forEach((province) => {

  const color =
    getRiskColor(province.economyImpact);

  const marker = L.circleMarker(

    province.coordinates,

    {
      radius: 10,
      color: color,
      fillColor: color,
      fillOpacity: 0.7,
      weight: 2
    }

  ).addTo(map);

  /* =====================================
     POPUP
  ===================================== */

  marker.bindPopup(`

    <div style="width:220px">

      <h3>${province.name}</h3>

      <hr>

      <p>
        <b>Ibu Kota:</b>
        ${province.capital}
      </p>

      <p>
        <b>Risiko:</b>
        ${province.risk}
      </p>

      <p>
        <b>Recovery:</b>
        ${province.recovery}%
      </p>

      <p>
        <b>Logistics:</b>
        ${province.logistics}%
      </p>

    </div>

  `);

  /* =====================================
     TOOLTIP
  ===================================== */

  marker.bindTooltip(

    `${province.name} | Risk ${province.economyImpact}%`

  );

  /* =====================================
     CLICK EVENT
  ===================================== */

  marker.on("click", () => {

    renderProvinceDetails(province);

    animateMarker(marker);

  });

});

/* =========================================
   MARKER ANIMATION
========================================= */

function animateMarker(marker) {

  let grow = true;

  let size = 10;

  const interval = setInterval(() => {

    if (grow) {

      size += 1;

      if (size >= 18) {
        grow = false;
      }

    } else {

      size -= 1;

      if (size <= 10) {

        clearInterval(interval);

      }

    }

    marker.setRadius(size);

  }, 50);

}

/* =========================================
   LOGISTIC ROUTES
========================================= */

const logisticRoutes = [

  [
    [-6.2, 106.8],
    [-6.9, 107.6]
  ],

  [
    [-6.9, 107.6],
    [-7.8, 110.4]
  ],

  [
    [-7.8, 110.4],
    [-7.2, 112.7]
  ],

  [
    [3.59, 98.67],
    [-0.95, 100.35]
  ]

];

/* =========================================
   DRAW ROUTES
========================================= */

logisticRoutes.forEach((route) => {

  L.polyline(route, {

    color: "#00f0ff",
    weight: 3,
    opacity: 0.7,
    dashArray: "8"

  }).addTo(map);

});

/* =========================================
   SAFE ZONES
========================================= */

const safeZones = [

  {
    name: "Zona Aman Sumatera",
    coordinates: [-0.8, 101.2]
  },

  {
    name: "Zona Aman Jawa",
    coordinates: [-7.2, 110.1]
  }

];

safeZones.forEach((zone) => {

  const marker = L.marker(
    zone.coordinates
  ).addTo(map);

  marker.bindPopup(`

    <h3>${zone.name}</h3>

    <p>
      Area simulasi pengungsian aman
      dan distribusi bantuan logistik.
    </p>

  `);

});

/* =========================================
   STRATEGIC INFRASTRUCTURE
========================================= */

const infrastructures = [

  {
    name: "Pelabuhan Tanjung Priok",
    coordinates: [-6.104, 106.886]
  },

  {
    name: "Bandara Soekarno Hatta",
    coordinates: [-6.125, 106.655]
  },

  {
    name: "Pelabuhan Belawan",
    coordinates: [3.78, 98.69]
  }

];

infrastructures.forEach((infra) => {

  const marker = L.marker(
    infra.coordinates
  ).addTo(map);

  marker.bindPopup(`

    <h3>${infra.name}</h3>

    <p>
      Infrastruktur strategis nasional.
    </p>

  `);

});

/* =========================================
   LIVE MAP REFRESH
========================================= */

setInterval(() => {

  console.log(
    "Realtime simulation updated..."
  );

}, 5000);