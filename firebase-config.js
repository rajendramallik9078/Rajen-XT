// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAGm_RiTJJ3UwVgKNbRgryzzeVk2-HjEb8",
  authDomain: "rajen-xt.firebaseapp.com",
  databaseURL: "https://rajen-xt-default-rtdb.firebaseio.com",
  projectId: "rajen-xt",
  storageBucket: "rajen-xt.firebasestorage.app",
  messagingSenderId: "1097892693450",
  appId: "1:1097892693450:web:81ce31749fdc85f41dbb33",
  measurementId: "G-RQ09W41ZDM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };