import { ref } from "vue";
import { auth } from "../firebase/config";
let error = ref(null);
let user = ref(auth.currentUser);
// get user
auth.onAuthStateChanged((_user) => {
  user.value = _user;
});
// function for signUp
let createAccount = async (email, password, displayName) => {
  try {
    let res = await auth.createUserWithEmailAndPassword(email, password);
    if (!res) {
      throw new Error("could not create user");
    }
    res.user.updateProfile({ displayName });
    return res;
  } catch (err) {
    error.value = err.message;
  }
};

// function for login
let signIn = async (email, password) => {
  try {
    let res = await auth.signInWithEmailAndPassword(email, password);
    if (!res) {
      throw new Error("Login in Failed try again");
    }
    return res;
  } catch (err) {
    error.value = err.message;
  }
};

// Function For logout
let signOut = async () => {
  try {
    await auth.signOut();
  } catch (err) {
    error.value = err.message;
  }
};

let userAccount = () => {
  return { error, createAccount, signIn, signOut, user };
};

export default userAccount;
