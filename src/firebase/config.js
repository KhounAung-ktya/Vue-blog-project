// For Firebase JS SDK v7.20.0 and later, measurementId is optional
import firebase from "firebase/app";
import "firebase/firestore";
import "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyCXxuCM2FYBoH9WXqiPZ_yB57n4hJAOWSs",
  authDomain: "blog-project-vue-340af.firebaseapp.com",
  projectId: "blog-project-vue-340af",
  storageBucket: "blog-project-vue-340af.firebasestorage.app",
  messagingSenderId: "773936551054",
  appId: "1:773936551054:web:96366394c5284a7e55a5df",
  measurementId: "G-11431KKLDW"
};

firebase.initializeApp(firebaseConfig);
  let db=firebase.firestore();
  let auth=firebase.auth();
  let timestamp=firebase.firestore.FieldValue.serverTimestamp;

export {db,auth,timestamp};