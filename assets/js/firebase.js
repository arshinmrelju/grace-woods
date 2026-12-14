/* ============================================================
   Grace Wood — Firebase
   Hosting is configured in firebase.json. This file only boots
   the web app and turns on Analytics in production.
   The web config below is public by design (it ships in the page).
   ============================================================ */

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import {
  getAnalytics,
  isSupported,
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyBscfjgEoIcwjU40gj35HoueGk9_7fNM8c",
  authDomain: "gracewoodsvillaplpy.firebaseapp.com",
  projectId: "gracewoodsvillaplpy",
  storageBucket: "gracewoodsvillaplpy.firebasestorage.app",
  messagingSenderId: "363055086441",
  appId: "1:363055086441:web:d8faa2812be29a92a75bf8",
  measurementId: "G-FZYHJDMWQX",
};

const app = initializeApp(firebaseConfig);

const localHosts = ["localhost", "127.0.0.1", "::1"];

if (!localHosts.includes(window.location.hostname)) {
  isSupported()
    .then((supported) => {
      if (supported) getAnalytics(app);
    })
    .catch(() => {
      /* Analytics is optional; never block the page on it. */
    });
}
