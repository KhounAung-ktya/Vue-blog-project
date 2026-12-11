<template>
  <nav v-if="user" class="d-flex justify-content-between align-items-center position-sticky top-0">
    <h2>Kaze <i class="fa-solid fa-wind"></i></h2>
    <div class="d-flex align-items-center">
      <button class="backHome me-2" @click="backHome"><i class="mx-auto d-block fa-solid fa-align-left"></i>Posts</button>

      <router-link :to="{ name: 'CreatePost' }" class=" text-light text-decoration-none">
        <p><i class="mb-1 mx-auto d-block fa-solid fa-plus"></i>Create</p>
      </router-link>
      <p>
        <i class="mb-1 mx-auto d-block fa-solid fa-user"></i
        >{{ user.displayName }}
      </p>
      <button @click="logOut" class="ms-2 btn btn-outline-light">LogOut</button>
    </div>
  </nav>
</template>

<script>
import userAccount from "@/composables/userAccount";
import { useRouter } from "vue-router";
export default {
  setup() {
    let router = useRouter();
    let backHome = ()=> router.push('/home');
    let { user, signOut } = userAccount();
    let logOut = () => {
      signOut();
      router.push("/");
      console.log("user logged out");
    };

    return { user, logOut, backHome };
  },
};
</script>

<style>
  .backHome{
    background-color: transparent;
    outline: none;
    border: none;
    color: white;
    margin-top: 4px;
    font-family: 'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;
    
  }
</style>
