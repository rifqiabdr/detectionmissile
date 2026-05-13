/* =========================================
   AI CHATBOT SYSTEM
========================================= */

const chatbotResponses = {

  "halo":
  "Halo operator. AI Command Center aktif.",

  "jakarta":
  "DKI Jakarta memiliki tingkat dampak ekonomi tinggi karena menjadi pusat pemerintahan dan logistik nasional.",

  "jawa barat":
  "Jawa Barat memiliki kawasan industri terbesar dan konektivitas logistik utama Indonesia.",

  "sumatera barat":
  "Sumatera Barat memiliki jalur distribusi strategis pesisir barat Sumatera.",

  "risiko":
  "Analisis risiko nasional dipengaruhi oleh urbanisasi, logistik, energi, dan infrastruktur digital.",

  "recovery":
  "Strategi recovery fokus pada stabilitas energi, komunikasi, dan distribusi nasional.",

  "logistik":
  "Jalur logistik nasional diprioritaskan pada pelabuhan, bandara, dan distribusi pangan.",

  "papua":
  "Papua memiliki tantangan geografis tinggi sehingga recovery logistik membutuhkan dukungan udara.",

  "default":
  "AI tidak menemukan data spesifik. Coba gunakan nama provinsi atau kata kunci lain."

};

/* =========================================
   SEND MESSAGE
========================================= */

function sendAIMessage() {

  const input =
  document.getElementById(
    "chatbot-input"
  );

  const message =
  input.value.toLowerCase().trim();

  if(message === "") return;

  appendMessage(
    "USER",
    message,
    "user-message"
  );

  setTimeout(() => {

    let response =
    chatbotResponses.default;

    for(const key in chatbotResponses){

      if(message.includes(key)){

        response =
        chatbotResponses[key];

      }

    }

    appendMessage(
      "AI",
      response,
      "ai-message"
    );

  }, 600);

  input.value = "";

}

/* =========================================
   APPEND MESSAGE
========================================= */

function appendMessage(
  sender,
  text,
  className
){

  const messages =
  document.getElementById(
    "chatbot-messages"
  );

  const div =
  document.createElement("div");

  div.className =
  `chat-message ${className}`;

  div.innerHTML = `

    <strong>${sender}</strong>

    <p>${text}</p>

  `;

  messages.appendChild(div);

  messages.scrollTop =
  messages.scrollHeight;

}

/* =========================================
   ENTER KEY
========================================= */

document.addEventListener(
  "keydown",
  (e) => {

    if(
      e.key === "Enter"
    ){

      sendAIMessage();

    }

  }
);

/* =========================================
   AI GREETING
========================================= */

window.addEventListener(
  "load",
  () => {

    setTimeout(() => {

      appendMessage(

        "AI",

        "AI Command Center online. Silakan masukkan analisis provinsi atau kata kunci.",

        "ai-message"

      );

    }, 2000);

  }
);