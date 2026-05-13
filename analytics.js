function initializeCharts() {

  /* =========================================
     IMPACT CHART
  ========================================= */

  const impactCanvas =
    document.getElementById("impactChart");

  new Chart(impactCanvas, {

    type: "bar",

    data: {

      labels: [
        "Ekonomi",
        "Infrastruktur",
        "Komunikasi",
        "Energi",
        "Populasi"
      ],

      datasets: [

        {
          label: "National Impact %",
          data: [88, 82, 79, 73, 84],

          borderWidth: 2
        }

      ]

    },

    options: {

      responsive: true,

      plugins: {

        legend: {
          labels: {
            color: "white"
          }
        }

      },

      scales: {

        x: {
          ticks: {
            color: "white"
          }
        },

        y: {
          ticks: {
            color: "white"
          },
          beginAtZero: true,
          max: 100
        }

      }

    }

  });

  /* =========================================
     RECOVERY CHART
  ========================================= */

  const recoveryCanvas =
    document.getElementById("recoveryChart");

  new Chart(recoveryCanvas, {

    type: "line",

    data: {

      labels: [
        "Week 1",
        "Week 2",
        "Week 3",
        "Week 4",
        "Week 5"
      ],

      datasets: [

        {
          label: "Recovery Simulation",

          data: [18, 35, 52, 73, 88],

          tension: 0.4,
          fill: false,
          borderWidth: 3
        }

      ]

    },

    options: {

      responsive: true,

      plugins: {

        legend: {
          labels: {
            color: "white"
          }
        }

      },

      scales: {

        x: {
          ticks: {
            color: "white"
          }
        },

        y: {
          ticks: {
            color: "white"
          },
          beginAtZero: true,
          max: 100
        }

      }

    }

  });

}

/* =========================================
   NATIONAL STATISTICS
========================================= */

function calculateNationalStats() {

  let totalImpact = 0;
  let totalRecovery = 0;

  provinceData.forEach((province) => {

    totalImpact += province.economyImpact;

    totalRecovery += province.recovery;

  });

  const averageImpact =
    Math.round(totalImpact / provinceData.length);

  const averageRecovery =
    Math.round(totalRecovery / provinceData.length);

  return {

    averageImpact,
    averageRecovery

  };

}

/* =========================================
   TOP RISK PROVINCES
========================================= */

function getTopRiskProvinces() {

  return provinceData
    .sort((a, b) => b.economyImpact - a.economyImpact)
    .slice(0, 5);

}

/* =========================================
   FASTEST RECOVERY
========================================= */

function getFastestRecovery() {

  return provinceData
    .sort((a, b) => b.recovery - a.recovery)
    .slice(0, 5);

}

/* =========================================
   AI STATUS
========================================= */

function updateAIStatus() {

  const statuses = [

    "AI Monitoring Active",
    "National Logistics Stable",
    "Strategic Systems Online",
    "Emergency Network Connected",
    "Recovery Simulation Running"

  ];

  return statuses[
    Math.floor(Math.random() * statuses.length)
  ];

}