<template>
    <!-- Header status -->
  <div class="mt-2">
    <h3>registrator</h3>
  </div>
   <!-- registration Form -->
  <form @submit.prevent="signUp">
    <input type="text" placeholder="Name" v-model="userName" />
    <input type="email" placeholder="Email" v-model="userEmail" />
    <input type="password" placeholder="Password" v-model="userPassword" />
    <button class="btn btn-outline-light">Signup</button>
    <!-- fontawesome Icon -->
    <div>
      <i class="fa-brands fa-facebook m-2 fs-3"></i>
      <i class="fa-brands fa-twitter m-2 fs-3"></i>
      <i class="fa-brands fa-google m-2 fs-3"></i>
    </div>
  </form>
</template>

<script>
import { ref } from 'vue';

export default {
  setup(){
    let userName = ref("");
    let userEmail = ref("");
    let userPassword = ref("");
    // function for user registration
    let signUp = async()=>{
       
    }
    

    return{userName,userEmail,userPassword,signUp}
  }  
};
</script>

<style></style>