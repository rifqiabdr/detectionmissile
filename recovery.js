function generateRecoveryPlan(province) {

  return `

    <div class="recovery-section">

      <h3>Strategi Pemulihan ${province.name}</h3>

      <p>
        Simulasi pemulihan wilayah dilakukan berdasarkan
        kepadatan populasi, infrastruktur utama,
        jalur logistik, serta stabilitas energi regional.
      </p>

      <div class="recovery-grid">

        <div class="recovery-card">
          <h4>Estimasi Pemulihan</h4>
          <p>${province.recovery}%</p>
        </div>

        <div class="recovery-card">
          <h4>Stabilitas Wilayah</h4>
          <p>${province.stability}%</p>
        </div>

        <div class="recovery-card">
          <h4>Ketersediaan Logistik</h4>
          <p>${province.logistics}%</p>
        </div>

      </div>

      <h3>Prioritas Pembangunan</h3>

      <ul>

        <li>
          Modernisasi infrastruktur komunikasi regional
        </li>

        <li>
          Penguatan jaringan distribusi logistik
        </li>

        <li>
          Penambahan pusat energi cadangan
        </li>

        <li>
          Pengembangan sistem smart monitoring
        </li>

        <li>
          Penguatan sistem evakuasi nasional
        </li>

        <li>
          Integrasi AI monitoring command center
        </li>

      </ul>

      <h3>Strategi Ekonomi</h3>

      <p>
        Pemulihan ekonomi difokuskan pada stabilitas industri,
        distribusi pangan nasional, transportasi strategis,
        serta digitalisasi jaringan komunikasi wilayah.
      </p>

      <h3>Teknologi yang Direkomendasikan</h3>

      <ul>

        <li>AI Infrastructure Monitoring</li>
        <li>Smart City Analytics</li>
        <li>Satellite Backup Communication</li>
        <li>Renewable Energy Grid</li>
        <li>Digital Logistics Tracking</li>
        <li>Regional Data Center System</li>

      </ul>

    </div>

  `;

}

/* =========================================
   RECOVERY SIMULATION ENGINE
========================================= */

function simulateRecoveryProgress(province) {

  const result = {

    week1: province.recovery - 50,
    week2: province.recovery - 35,
    week3: province.recovery - 20,
    week4: province.recovery - 10,
    final: province.recovery

  };

  return result;

}

/* =========================================
   LOGISTIC RECOVERY
========================================= */

function logisticRecoveryAnalysis(province) {

  if (province.logistics >= 80) {

    return `
      Jalur logistik ${province.name}
      tergolong sangat stabil dengan akses
      distribusi regional yang kuat.
    `;

  }

  if (province.logistics >= 60) {

    return `
      Jalur logistik ${province.name}
      membutuhkan optimalisasi distribusi
      dan peningkatan backup transportasi.
    `;

  }

  return `
    Jalur logistik ${province.name}
    membutuhkan penguatan infrastruktur
    dan distribusi darurat nasional.
  `;

}

/* =========================================
   ENERGY RECOVERY
========================================= */

function energyRecovery(province) {

  return `

    <div class="energy-section">

      <h3>Stabilitas Energi</h3>

      <p>
        Sistem energi regional ${province.name}
        dianalisis menggunakan simulasi
        ketahanan distribusi listrik,
        backup generator,
        dan smart energy management.
      </p>

      <div class="progress-bar">
        <div
          class="progress-fill"
          style="width:${province.energyImpact}%">
        </div>
      </div>

      <p>
        Tingkat ketahanan energi:
        ${100 - province.energyImpact}%
      </p>

    </div>

  `;

}