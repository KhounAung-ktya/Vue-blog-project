<template>
  
  <div class="welcome">
    <!-- Login Component -->
    <div v-if="showLogin">
      <Login></Login>
      <p>
        Don't have a account?
        <span @click="showLogin = !showLogin">Creat account</span>
      </p>
    </div>
    <!-- SignUp Component -->
    <div v-else>
      <Signup> </Signup>
      <p>
        Already have a account?
        <span @click="showLogin = !showLogin">SignIn</span>
      </p>
    </div>
  </div>
</template>

<script>
import Signup from "../components/Signup";
import Login from "../components/Login";
import { ref } from "vue";
export default {
  components: {
    Signup,
    Login,
  },

  setup() {
    let showLogin = ref(true);
 
    return { showLogin };
  },
};
</script>

<style>
header h1{
  text-align: center;
  margin: 45px 0;
}

.welcome form {
  width: 300px;
  margin: 20px auto;
}

.welcome h3 {
  text-transform: uppercase;
  font-weight: bolder;
}

.welcome span {
  font-weight: bold;
  text-decoration: underline;
  cursor: pointer;
}
.welcome button {
  margin: 45px auto;
  padding: 5px 20px;
  font-size: large;
}
</style>
