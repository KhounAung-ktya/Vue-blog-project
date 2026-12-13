<template>
  <Navbar></Navbar>
  <div>
    <PostList></PostList>
  </div>
</template>

<script>
import PostList from "../components/PostList";
import Navbar from "../components/Navbar";
import { useRouter } from "vue-router";
import { watch } from "vue";
import getUser from "@/composables/getUser";
export default {
  components: {
    PostList,
    Navbar,
  },
  setup() {
    let router = useRouter();
    let {user} = getUser();
    watch(user, ()=>{
      if(!user.value){
          router.push({name:'Welcome'})
      }
    })
  
  },
};
</script>
