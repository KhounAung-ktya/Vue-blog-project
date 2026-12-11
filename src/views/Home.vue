<template>
  <Navbar></Navbar>
  <div>
    <PostList :posts="posts"></PostList>
  </div>
</template>

<script>
import PostList from "../components/PostList";
import userAccount from "@/composables/userAccount";
import Navbar from "../components/Navbar";
import { useRouter } from "vue-router";
import getPosts from "@/composables/getPosts";
import { watch } from "vue";
export default {
  components: {
    PostList,
    Navbar,
  },
  setup() {
    let { error, posts, load } = getPosts();
    let { user } = userAccount();
    let router = useRouter();
      watch(user, ()=>{
          if(!user.value){
            router.push('/')
          }
      })

    load();
    return { error, posts };
  },
};
</script>
