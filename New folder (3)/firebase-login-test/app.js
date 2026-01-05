// Import Firebase SDKs (v10 modular)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// 🔥 YOUR FIREBASE CONFIG (AS GIVEN)
const firebaseConfig = {
  apiKey: "AIzaSyCXXzv3992-S1naR3TPQpN9XxvdB6LTvvU",
  authDomain: "sign-up-a798e.firebaseapp.com",
  projectId: "sign-up-a798e",
  storageBucket: "sign-up-a798e.firebasestorage.app",
  messagingSenderId: "382751193114",
  appId: "1:382751193114:web:571d87daa2365663ccb9a3",
  measurementId: "G-0MHDNXC3H0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// ================= REGISTER =================
window.register = function () {
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;
  const message = document.getElementById("message");

  if (!email || !password) {
    message.innerText = "❌ Please fill all fields";
    return;
  }

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      message.innerText = "✅ Registration successful!";
      setTimeout(() => {
        window.location.href = "login.html";
      }, 1500);
    })
    .catch((error) => {
      message.innerText = error.message;
    });
};

// ================= LOGIN =================
window.login = function () {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  const message = document.getElementById("message");

  if (!email || !password) {
    message.innerText = "❌ Please fill all fields";
    return;
  }

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      message.innerText = "✅ Login successful!";
      // later redirect to dashboard
      // window.location.href = "dashboard.html";
    })
    .catch((error) => {
      message.innerText = error.message;
    });
};
