/* =========================================
   LOADING SCREEN
========================================= */

window.addEventListener("load", () => {

  setTimeout(() => {

    document.getElementById(
      "loading-screen"
    ).style.display = "none";

  }, 4000);

  initializeCharts();

  generateAlerts();

  updateClock();

  setInterval(updateClock, 1000);

});

/* =========================================
   REALTIME CLOCK
========================================= */

function updateClock() {

  const now = new Date();

  document.getElementById("clock")
    .innerText = now.toLocaleString();

}

/* =========================================
   ALERT SYSTEM
========================================= */

function generateAlerts() {

  const alerts = [

    "AI monitoring active in western logistics corridor.",

    "Strategic recovery simulation updated.",

    "Emergency energy backup online.",

    "National communication system stabilized.",

    "Evacuation simulation successfully synchronized.",

    "Infrastructure analysis updated for all provinces."

  ];

  const container =
    document.getElementById(
      "alertsContainer"
    );

  alerts.forEach((alert) => {

    const div =
      document.createElement("div");

    div.className = "alert-item";

    div.innerHTML = `

      <strong>AI ALERT</strong>
      <p>${alert}</p>

    `;

    container.appendChild(div);

  });

}

/* =========================================
   RENDER PROVINCE DETAILS
========================================= */

function renderProvinceDetails(province) {

  const container =
    document.getElementById(
      "provinceDetails"
    );

  container.innerHTML = `

    <h2>${province.name}</h2>

    <br>

    <p>
      <b>Ibu Kota:</b>
      ${province.capital}
    </p>

    <p>
      <b>Populasi:</b>
      ${province.population}
    </p>

    <p>
      <b>Kepadatan:</b>
      ${province.density}
    </p>

    <p>
      <b>Urbanisasi:</b>
      ${province.urbanization}
    </p>

    <p>
      <b>Tingkat Risiko:</b>
      ${province.risk}
    </p>

    <br>

    <h3>Dampak Infrastruktur</h3>

    <div class="progress-bar">
      <div
        class="progress-fill"
        style="
          width:${province.infrastructureImpact}%">
      </div>
    </div>

    <h3>Dampak Ekonomi</h3>

    <div class="progress-bar">
      <div
        class="progress-fill"
        style="
          width:${province.economyImpact}%">
      </div>
    </div>

    <h3>Dampak Komunikasi</h3>

    <div class="progress-bar">
      <div
        class="progress-fill"
        style="
          width:${province.communicationImpact}%">
      </div>
    </div>

    <h3>Dampak Energi</h3>

    <div class="progress-bar">
      <div
        class="progress-fill"
        style="
          width:${province.energyImpact}%">
      </div>
    </div>

    <h3>Dampak Populasi</h3>

    <div class="progress-bar">
      <div
        class="progress-fill"
        style="
          width:${province.populationImpact}%">
      </div>
    </div>

    <br>

    <h3>Analisis Strategis</h3>

    <p>
      ${province.analysis}
    </p>

    <br>

    <h3>Infrastruktur Utama</h3>

    <ul>

      ${province.infrastructures
        .map(item => `<li>${item}</li>`)
        .join("")}

    </ul>

    <br>

    ${generateRecoveryPlan(province)}

    <br>

    ${generateRefugeeSystem(province)}

    <br>

    ${generateInfrastructurePlan(province)}

  `;

}

/* =========================================
   SEARCH SYSTEM
========================================= */

const searchInput =
  document.getElementById(
    "searchProvince"
  );

searchInput.addEventListener(
  "input",
  (e) => {

    const keyword =
      e.target.value.toLowerCase();

    const province =
      provinceData.find((item) =>

        item.name
          .toLowerCase()
          .includes(keyword)

      );

    if (province) {

      renderProvinceDetails(province);

    }

  }
);

/* =========================================
   DARK / LIGHT MODE
========================================= */

const themeToggle =
  document.getElementById(
    "themeToggle"
  );

let darkMode = true;

themeToggle.addEventListener(
  "click",
  () => {

    darkMode = !darkMode;

    if (!darkMode) {

      document.body.style.background =
        "#f0f0f0";

      document.body.style.color =
        "black";

    } else {

      document.body.style.background =
        "#071018";

      document.body.style.color =
        "white";

    }

  }
);

/* =========================================
   FULLSCREEN
========================================= */

const fullscreenBtn =
  document.getElementById(
    "fullscreenBtn"
  );

fullscreenBtn.addEventListener(
  "click",
  () => {

    if (!document.fullscreenElement) {

      document.documentElement
        .requestFullscreen();

    } else {

      document.exitFullscreen();

    }

  }
);

/* =========================================
   ENTER BUTTON
========================================= */

document.getElementById(
  "enterBtn"
).addEventListener("click", () => {

  document.getElementById(
    "dashboard"
  ).scrollIntoView({

    behavior: "smooth"

  });

});

/* =========================================
   AUTO REFRESH SIMULATION
========================================= */

setInterval(() => {

  console.log(
    "AI simulation auto-refresh..."
  );

}, 10000);

/* =========================================
   AI STATUS SYSTEM
========================================= */

setInterval(() => {

  console.log(
    updateAIStatus()
  );

}, 7000);