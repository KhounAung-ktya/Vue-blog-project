<template>
    <!-- Header status -->
  <div class="mt-2">
    <h3>Login</h3>
    <p class="fw-bold">Please enter your email and password</p>
  </div>
  <!-- Login Form -->
  <form @submit.prevent="logIn">
    <input type="email" placeholder="Email" v-model="userEmail" />
    <input type="password" placeholder="Password" v-model="userPassword" />
    <button class="btn btn-outline-light">Login</button>
    <!-- fontawesome Icon -->
    <div>
      <i class="fa-brands fa-facebook m-2 fs-3"></i>
      <i class="fa-brands fa-twitter m-2 fs-3"></i>
      <i class="fa-brands fa-google m-2 fs-3"></i>
    </div>
  </form>
</template>

<script>
import { ref } from "vue";

export default {
  setup() {
    let userEmail = ref("");
    let userPassword = ref("");
    // function for user login
    let logIn = () => {
      console.log(userEmail.value, userPassword.value);
    };
    
    return { userEmail, userPassword, logIn };
  },
};
</script>

<style></style>
