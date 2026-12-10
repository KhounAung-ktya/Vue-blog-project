<template>
    <nav class="d-flex justify-content-between align-items-center">
        <h2>Kaze <i class="fa-solid fa-wind"></i></h2>
        <div class="d-flex align-items-center">
            <router-link>
                <p><i class="mb-1 mx-auto d-block fa-solid fa-align-left"></i> Posts</p>
            </router-link>
            <router-link>
                <p><i class="mb-1 mx-auto d-block fa-solid fa-plus"></i>Create</p>
            </router-link>
            <p v-if="user">
                <i class="mb-1 mx-auto d-block fa-solid fa-user"></i>{{ user.displayName }}
            </p>
            <button @click="logOut" class="ms-2 btn btn-outline-light">LogOut</button>
        </div>
    </nav>
</template>

<script>
import userAccount from "@/composables/userAccount";
export default {
    setup() {
        let { user,signOut } = userAccount();
        let logOut = ()=>{
            signOut();
            console.log("user logged out");
            
        }

        return { user, logOut };
    },
};
</script>

<style></style>
