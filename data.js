/* =========================================================
   DATA PROVINSI INDONESIA
========================================================= */

const provinceData = [

  {
    name: "Aceh",
    capital: "Banda Aceh",
    population: "5.4 Juta",
    density: "96/km²",
    urbanization: "45%",
    economyImpact: 58,
    infrastructureImpact: 52,
    communicationImpact: 50,
    energyImpact: 47,
    populationImpact: 43,
    recovery: 72,
    logistics: 68,
    stability: 70,
    risk: "Medium",
    coordinates: [5.55, 95.32],

    infrastructures: [
      "Pelabuhan Malahayati",
      "Bandara Sultan Iskandar Muda",
      "Jalur Distribusi Barat"
    ],

    analysis:
      "Aceh memiliki posisi strategis pada jalur barat Indonesia dan distribusi maritim regional."
  },

  {
    name: "Sumatera Utara",
    capital: "Medan",
    population: "15 Juta",
    density: "203/km²",
    urbanization: "67%",
    economyImpact: 72,
    infrastructureImpact: 74,
    communicationImpact: 69,
    energyImpact: 66,
    populationImpact: 70,
    recovery: 78,
    logistics: 82,
    stability: 74,
    risk: "High",
    coordinates: [3.59, 98.67],

    infrastructures: [
      "Pelabuhan Belawan",
      "Bandara Kualanamu",
      "Kawasan Industri Medan"
    ],

    analysis:
      "Sumatera Utara menjadi pusat logistik utama wilayah utara Sumatera."
  },

  {
    name: "Sumatera Barat",
    capital: "Padang",
    population: "5.7 Juta",
    density: "134/km²",
    urbanization: "58%",
    economyImpact: 64,
    infrastructureImpact: 62,
    communicationImpact: 60,
    energyImpact: 57,
    populationImpact: 55,
    recovery: 80,
    logistics: 73,
    stability: 79,
    risk: "Medium",
    coordinates: [-0.95, 100.35],

    infrastructures: [
      "Pelabuhan Teluk Bayur",
      "Bandara Minangkabau",
      "Jalur Distribusi Barat"
    ],

    analysis:
      "Sumatera Barat memiliki posisi strategis pada jalur pesisir dan logistik regional."
  },

  {
    name: "DKI Jakarta",
    capital: "Jakarta",
    population: "11 Juta",
    density: "16000/km²",
    urbanization: "100%",
    economyImpact: 98,
    infrastructureImpact: 95,
    communicationImpact: 96,
    energyImpact: 92,
    populationImpact: 95,
    recovery: 85,
    logistics: 94,
    stability: 75,
    risk: "Critical",
    coordinates: [-6.2, 106.8],

    infrastructures: [
      "Pelabuhan Tanjung Priok",
      "Bandara Soekarno-Hatta",
      "National Data Center"
    ],

    analysis:
      "DKI Jakarta merupakan pusat ekonomi, pemerintahan, dan logistik nasional."
  },

  {
    name: "Jawa Barat",
    capital: "Bandung",
    population: "50 Juta",
    density: "1365/km²",
    urbanization: "74%",
    economyImpact: 90,
    infrastructureImpact: 87,
    communicationImpact: 85,
    energyImpact: 82,
    populationImpact: 91,
    recovery: 81,
    logistics: 89,
    stability: 78,
    risk: "Critical",
    coordinates: [-6.91, 107.61],

    infrastructures: [
      "Pelabuhan Patimban",
      "Bandara Kertajati",
      "Kawasan Industri Bekasi"
    ],

    analysis:
      "Jawa Barat memiliki konektivitas industri terbesar di Indonesia."
  }

];

/* =========================================================
   DATA PROVINSI TAMBAHAN
========================================================= */

const additionalProvinces = [

{
  name:"Riau",
  coordinates:[0.5,101.45]
},

{
  name:"Kepulauan Riau",
  coordinates:[3.95,108.14]
},

{
  name:"Jambi",
  coordinates:[-1.6,103.61]
},

{
  name:"Sumatera Selatan",
  coordinates:[-2.99,104.76]
},

{
  name:"Bengkulu",
  coordinates:[-3.8,102.26]
},

{
  name:"Lampung",
  coordinates:[-5.45,105.26]
},

{
  name:"Bangka Belitung",
  coordinates:[-2.13,106.11]
},

{
  name:"Banten",
  coordinates:[-6.12,106.15]
},

{
  name:"Jawa Tengah",
  coordinates:[-6.99,110.42]
},

{
  name:"DI Yogyakarta",
  coordinates:[-7.8,110.36]
},

{
  name:"Jawa Timur",
  coordinates:[-7.25,112.75]
},

{
  name:"Bali",
  coordinates:[-8.65,115.22]
},

{
  name:"NTB",
  coordinates:[-8.58,116.1]
},

{
  name:"NTT",
  coordinates:[-10.17,123.6]
},

{
  name:"Kalimantan Barat",
  coordinates:[-0.02,109.34]
},

{
  name:"Kalimantan Tengah",
  coordinates:[-2.21,113.92]
},

{
  name:"Kalimantan Selatan",
  coordinates:[-3.32,114.59]
},

{
  name:"Kalimantan Timur",
  coordinates:[-0.5,117.15]
},

{
  name:"Kalimantan Utara",
  coordinates:[3.3,117.63]
},

{
  name:"Sulawesi Utara",
  coordinates:[1.49,124.84]
},

{
  name:"Gorontalo",
  coordinates:[0.54,123.05]
},

{
  name:"Sulawesi Tengah",
  coordinates:[-0.89,119.87]
},

{
  name:"Sulawesi Barat",
  coordinates:[-2.67,118.88]
},

{
  name:"Sulawesi Selatan",
  coordinates:[-5.14,119.41]
},

{
  name:"Sulawesi Tenggara",
  coordinates:[-3.99,122.52]
},

{
  name:"Maluku",
  coordinates:[-3.65,128.19]
},

{
  name:"Maluku Utara",
  coordinates:[0.78,127.38]
},

{
  name:"Papua",
  coordinates:[-2.53,140.71]
},

{
  name:"Papua Barat",
  coordinates:[-0.86,134.06]
},

{
  name:"Papua Tengah",
  coordinates:[-3.36,135.5]
},

{
  name:"Papua Pegunungan",
  coordinates:[-4.08,138.95]
},

{
  name:"Papua Selatan",
  coordinates:[-8.49,140.4]
},

{
  name:"Papua Barat Daya",
  coordinates:[-0.86,131.25]
}

];

/* =========================================================
   GENERATE DATA OTOMATIS
========================================================= */

additionalProvinces.forEach((province, index) => {

  provinceData.push({

    name: province.name,

    capital: "Capital City",

    population: `${2 + index} Juta`,

    density: `${100 + index}/km²`,

    urbanization: `${40 + index}%`,

    economyImpact: 50 + (index % 40),

    infrastructureImpact: 45 + (index % 35),

    communicationImpact: 40 + (index % 30),

    energyImpact: 38 + (index % 30),

    populationImpact: 44 + (index % 35),

    recovery: 60 + (index % 30),

    logistics: 55 + (index % 30),

    stability: 58 + (index % 30),

    risk:
      index % 2 === 0
      ? "Medium"
      : "High",

    coordinates: province.coordinates,

    infrastructures: [
      "Pelabuhan Strategis",
      "Bandara Regional",
      "Jalur Logistik Nasional"
    ],

    analysis:
      `${province.name} memiliki posisi strategis berdasarkan kepadatan populasi, distribusi logistik, dan ketahanan wilayah regional.`

  });

});