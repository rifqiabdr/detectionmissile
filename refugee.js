function generateRefugeeSystem(province) {

  return `

    <div class="refugee-section">

      <h3>Sistem Pengungsian ${province.name}</h3>

      <p>
        Simulasi pengungsian dirancang untuk
        memprioritaskan wilayah urban,
        kawasan industri,
        dan jalur distribusi strategis.
      </p>

      <div class="refugee-grid">

        <div class="refugee-card">
          <h4>Kapasitas Pengungsian</h4>
          <p>
            ${calculateRefugeeCapacity(province)}
            Jiwa
          </p>
        </div>

        <div class="refugee-card">
          <h4>Rumah Sakit Darurat</h4>
          <p>
            ${calculateEmergencyHospitals(province)}
            Unit
          </p>
        </div>

        <div class="refugee-card">
          <h4>Pusat Bantuan</h4>
          <p>
            ${calculateAidCenters(province)}
            Lokasi
          </p>
        </div>

      </div>

      <h3>Prioritas Evakuasi</h3>

      <ul>

        <li>Kawasan padat penduduk</li>

        <li>Pusat industri nasional</li>

        <li>Wilayah pesisir strategis</li>

        <li>Zona ekonomi utama</li>

        <li>Jalur logistik nasional</li>

      </ul>

      <h3>Distribusi Bantuan</h3>

      <p>
        Distribusi bantuan dilakukan menggunakan
        jalur logistik darat, laut, dan udara
        dengan sistem monitoring realtime.
      </p>

      <h3>Fasilitas Pengungsian</h3>

      <ul>

        <li>Pusat medis darurat</li>

        <li>Gudang pangan otomatis</li>

        <li>Backup energi sementara</li>

        <li>Internet komunikasi darurat</li>

        <li>Sistem AI monitoring kesehatan</li>

      </ul>

      <h3>Analisis Risiko Pengungsian</h3>

      <p>
        Tingkat risiko pengungsian di
        ${province.name}
        dipengaruhi oleh kepadatan penduduk,
        kapasitas infrastruktur,
        dan kestabilan jalur distribusi regional.
      </p>

    </div>

  `;

}

/* =========================================
   REFUGEE CAPACITY
========================================= */

function calculateRefugeeCapacity(province) {

  return (
    province.populationImpact * 2000
  ).toLocaleString();

}

/* =========================================
   EMERGENCY HOSPITALS
========================================= */

function calculateEmergencyHospitals(province) {

  return Math.floor(
    province.populationImpact / 3
  );

}

/* =========================================
   AID CENTERS
========================================= */

function calculateAidCenters(province) {

  return Math.floor(
    province.logistics / 4
  );

}

/* =========================================
   EVACUATION ROUTES
========================================= */

function generateEvacuationRoutes(province) {

  return [

    `Jalur Utama ${province.name}`,
    `Jalur Selatan ${province.name}`,
    `Jalur Distribusi Timur ${province.name}`,
    `Jalur Pengungsian Barat ${province.name}`

  ];

}

/* =========================================
   EMERGENCY STATUS
========================================= */

function refugeeEmergencyStatus(province) {

  if (province.populationImpact >= 85) {

    return "Critical Evacuation Priority";

  }

  if (province.populationImpact >= 65) {

    return "High Priority";

  }

  return "Moderate Priority";

}

/* =========================================
   LOGISTIC DISTRIBUTION
========================================= */

function simulateAidDistribution(province) {

  return {

    food: `${province.logistics}%`,
    medicine: `${province.recovery}%`,
    energy: `${province.stability}%`,
    communication: `${province.communicationImpact}%`

  };

}