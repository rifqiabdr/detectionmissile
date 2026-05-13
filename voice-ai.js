/* =========================================
   AI VOICE ASSISTANT INDONESIA
========================================= */

const aiVoiceMessages = [

  "Peringatan. Risiko tinggi terdeteksi pada jalur logistik wilayah barat.",

  "Sistem pemantauan nasional aktif.",

  "Simulasi pemulihan infrastruktur berhasil diperbarui.",

  "Komunikasi satelit nasional stabil.",

  "Distribusi bantuan logistik sedang berjalan.",

  "Pusat komando kecerdasan buatan aktif.",

  "Analisis provinsi selesai diproses.",

  "Sistem energi cadangan dalam kondisi aman."

];

/* =========================================
   FUNGSI SUARA AI
========================================= */

function speakAI(message){

  /* hentikan suara sebelumnya */

  window.speechSynthesis.cancel();

  const speech =
  new SpeechSynthesisUtterance();

  speech.text = message;

  /* bahasa indonesia */

  speech.lang = "id-ID";

  /* pengaturan suara */

  speech.volume = 1;

  speech.rate = 0.9;

  speech.pitch = 0.8;

  /* pilih voice indonesia jika ada */

  const voices =
  window.speechSynthesis.getVoices();

  const indoVoice =
  voices.find(voice =>
    voice.lang.includes("id")
  );

  if(indoVoice){

    speech.voice = indoVoice;

  }

  window.speechSynthesis.speak(
    speech
  );

}

/* =========================================
   RANDOM ALERT
========================================= */

function randomAIAlert(){

  const randomMessage =

    aiVoiceMessages[
      Math.floor(
        Math.random() *
        aiVoiceMessages.length
      )
    ];

  speakAI(randomMessage);

}

/* =========================================
   STARTUP VOICE
========================================= */

window.addEventListener(
  "load",
  () => {

    setTimeout(() => {

      speakAI(

        "Pusat komando kecerdasan buatan aktif."

      );

    }, 4000);

  }
);

/* =========================================
   AUTO ALERT LOOP
========================================= */

setInterval(() => {

  randomAIAlert();

}, 30000);