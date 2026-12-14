<template>
  <!-- Header status -->
  <div class="mt-2">
    <h3>registrator</h3>
    <p>Sign Up with Email and Password!</p>
  </div>
  <!-- registration Form -->
  <form @submit.prevent="signUp">
    <input
      type="text"
      placeholder="Name"
      maxlength="8"
      required
      v-model="displayName"
    />
    <input type="email" placeholder="Email" v-model="userEmail" />
    <input type="password" placeholder="Password" v-model="userPassword" />
    <div class="error" v-if="error">{{ error }}</div>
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
import userAccount from "@/composables/userAccount";
import { ref } from "vue";
import { useRouter } from "vue-router";

export default {
  setup() {
    let displayName = ref("");
    let userEmail = ref("");
    let userPassword = ref("");
    let router = useRouter();
    let { error, createAccount } = userAccount();
    // function for user registration
    let signUp = async () => {
      let res = await createAccount(
        userEmail.value,
        userPassword.value,
        displayName.value,
      );
      if (res) {
        router.push({ name: "home" });
      }
    };

    return { displayName, userEmail, userPassword, signUp, error };
  },
};
</script>

<style></style>
