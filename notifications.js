/* =========================================
   AI NOTIFICATION SYSTEM
========================================= */

const notificationMessages = [

  "AI monitoring synchronized.",
  "National logistics updated.",
  "Strategic infrastructure stabilized.",
  "Emergency network online.",
  "Recovery simulation completed.",
  "Satellite communication active.",
  "Regional command connected.",
  "Energy backup system operational."

];

/* =========================================
   CREATE CONTAINER
========================================= */

const notificationContainer =
document.createElement("div");

notificationContainer.id =
"notification-container";

document.body.appendChild(
  notificationContainer
);

/* =========================================
   SHOW NOTIFICATION
========================================= */

function showNotification(message) {

  const notification =
  document.createElement("div");

  notification.className =
  "ai-notification";

  notification.innerHTML = `

    <strong>AI SYSTEM</strong>

    <p>${message}</p>

  `;

  notificationContainer.appendChild(
    notification
  );

  setTimeout(() => {

    notification.classList.add(
      "show"
    );

  }, 100);

  setTimeout(() => {

    notification.classList.remove(
      "show"
    );

    setTimeout(() => {

      notification.remove();

    }, 500);

  }, 4000);

}

/* =========================================
   RANDOM NOTIFICATION LOOP
========================================= */

setInterval(() => {

  const randomMessage =

    notificationMessages[
      Math.floor(
        Math.random() *
        notificationMessages.length
      )
    ];

  showNotification(randomMessage);

}, 8000);