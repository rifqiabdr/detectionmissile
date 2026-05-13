function generateInfrastructurePlan(province) {

  return `

    <div class="infrastructure-section">

      <h3>
        Rekomendasi Infrastruktur ${province.name}
      </h3>

      <p>
        Sistem rekomendasi dibangun menggunakan
        simulasi kepadatan populasi,
        ketahanan wilayah,
        jalur logistik,
        dan stabilitas ekonomi regional.
      </p>

      <div class="infrastructure-grid">

        <div class="infra-card">
          <h4>Smart City System</h4>
          <p>
            Integrasi AI monitoring,
            sensor kota,
            dan pengawasan realtime.
          </p>
        </div>

        <div class="infra-card">
          <h4>Backup Energi</h4>
          <p>
            Pengembangan microgrid,
            solar backup,
            dan generator regional.
          </p>
        </div>

        <div class="infra-card">
          <h4>Internet Infrastruktur</h4>
          <p>
            Jalur fiber optic cadangan,
            satelit komunikasi,
            dan emergency tower.
          </p>
        </div>

        <div class="infra-card">
          <h4>Data Center</h4>
          <p>
            Pusat data regional
            dengan AI disaster recovery.
          </p>
        </div>

      </div>

      <h3>Prioritas Infrastruktur</h3>

      <ul>

        <li>
          Pembangunan rumah sakit strategis
        </li>

        <li>
          Jalur logistik nasional baru
        </li>

        <li>
          Pusat distribusi pangan otomatis
        </li>

        <li>
          Pelabuhan strategis regional
        </li>

        <li>
          Jalur komunikasi darurat
        </li>

        <li>
          Smart surveillance infrastructure
        </li>

        <li>
          AI command monitoring center
        </li>

      </ul>

      <h3>Analisis Infrastruktur</h3>

      <p>
        ${province.name}
        membutuhkan peningkatan kapasitas
        distribusi regional,
        redundansi energi,
        serta integrasi sistem digital nasional
        untuk meningkatkan stabilitas wilayah.
      </p>

      <h3>Kawasan Strategis</h3>

      <ul>

        ${province.infrastructures
          .map(item => `<li>${item}</li>`)
          .join("")}

      </ul>

    </div>

  `;

}

/* =========================================
   INFRASTRUCTURE SCORE
========================================= */

function calculateInfrastructureScore(province) {

  return Math.floor(

    (
      province.infrastructureImpact +
      province.logistics +
      province.stability
    ) / 3

  );

}

/* =========================================
   DIGITAL READINESS
========================================= */

function digitalReadiness(province) {

  const score =
    province.communicationImpact +
    province.logistics;

  if (score >= 150) {

    return "Advanced Digital Infrastructure";

  }

  if (score >= 120) {

    return "Developing Digital Infrastructure";

  }

  return "Limited Digital Infrastructure";

}

/* =========================================
   ENERGY SECURITY
========================================= */

function energySecurityLevel(province) {

  if (province.energyImpact >= 80) {

    return "Critical";

  }

  if (province.energyImpact >= 60) {

    return "Medium";

  }

  return "Stable";

}

/* =========================================
   AI RECOMMENDATION
========================================= */

function generateAIRecommendation(province) {

  return `

    AI merekomendasikan peningkatan
    stabilitas logistik,
    backup energi,
    redundansi komunikasi,
    serta modernisasi pusat data
    untuk meningkatkan ketahanan wilayah
    ${province.name}.

  `;

}