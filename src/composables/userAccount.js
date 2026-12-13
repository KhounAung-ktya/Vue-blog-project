import { ref } from "vue";
import { auth } from "../firebase/config";
let error = ref(null);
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
    console.log("user Logged out");
  } catch (err) {
    error.value = err.message;
    console.log(err.value);
  }
};

let userAccount = () => {
  return { error, createAccount, signIn, signOut };
};

export default userAccount;
