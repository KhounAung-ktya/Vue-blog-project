<template>
  <nav
    v-if="user"
    class="d-flex justify-content-between align-items-center position-sticky top-0"
  >
    <h2 class="logo">Kaze <i class="fa-solid fa-wind"></i></h2>
    <div class="d-flex align-items-center navBar-item">
      <div>
        <router-link
          :to="{ name: 'home' }"
          class="text-light text-decoration-none"
        >
          <p>
            <i class="mb-1 mx-auto d-block fa-solid fa-align-left"></i>Posts
          </p>
        </router-link>
      </div>

      <div>
        <router-link
          :to="{ name: 'CreatePost' }"
          class="text-light text-decoration-none"
        >
          <p><i class="mb-1 mx-auto d-block fa-solid fa-plus"></i>Create</p>
        </router-link>
      </div>
      <div>
        <p>
          <i class="mb-1 mx-auto d-block fa-solid fa-user"></i
          >{{ user.displayName }}
        </p>
      </div>
      <button @click="logOut" class="ms-2 btn btn-outline-light">LogOut</button>
    </div>
  </nav>
</template>

<script>
import getUser from "@/composables/getUser";
import userAccount from "@/composables/userAccount";
export default {
  setup() {
    let { signOut } = userAccount();
    let { user } = getUser();
    let logOut = async () => {
      await signOut();

      console.log(user.value);
    };

    return { user, logOut };
  },
};
</script>

<style>
.logo {
  margin: 0 20px;
}

.navBar-item div{ 
  max-width: 100px;
  text-align: center;
  width: 70px;
  height: 65px;
}
</style>
