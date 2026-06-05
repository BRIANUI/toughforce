import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCybgQcRQmmyWipJO02KJ1_XisRffnKOIc",
  authDomain: "educentral-vl7k8.firebaseapp.com",
  databaseURL: "https://educentral-vl7k8-default-rtdb.firebaseio.com",
  projectId: "educentral-vl7k8",
  storageBucket: "educentral-vl7k8.firebasestorage.app",
  messagingSenderId: "1031484231297",
  appId: "1:1031484231297:web:d189a5ecaccde43bfdc780",
};

export const firebaseApp = initializeApp(firebaseConfig);
export const db = getDatabase(firebaseApp);
export const storage = getStorage(firebaseApp);
