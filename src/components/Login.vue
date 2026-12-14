<template>
    <!-- Header status -->
  <div class="mt-2">
    <h3>Login</h3>
    <p class="fw-bold">Please enter your email and password!</p>
  </div>
  <!-- Login Form -->
  <form @submit.prevent="logIn">
    <input type="email" placeholder="Email" v-model="userEmail" />
    <input type="password" placeholder="Password" v-model="userPassword" />
    <div class="error" v-if="error"> {{ error }}</div>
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
import userAccount from "@/composables/userAccount";
import { ref } from "vue";
import { useRouter } from "vue-router";

export default {
  setup() {
    let userEmail = ref("");
    let userPassword = ref("");
    let {error,signIn} = userAccount();
    let router = useRouter();
    // function for user login
    let logIn = async() => {
      let res = await signIn(userEmail.value,userPassword.value)
      if(res){
        console.log(res.user);
       router.push({name:'home'}) 
      }
      
    };
    
    return { userEmail, userPassword, logIn, error };
  },
};
</script>

<style></style>
