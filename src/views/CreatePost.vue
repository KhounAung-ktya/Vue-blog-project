<template>
  <Navbar></Navbar>
  <div class="container">
    <header>
      <h2 class="fw-bolder">Create a post</h2>
      <p>
        Title and body are enough. The post is public as soon as you publish.
      </p>
    </header>
    <form @submit.prevent="addPost">
      <label>Title</label>
      <input
        v-model="title"
        type="text"
        maxlength="140"
        required
        placeholder="Start with the tension"
      />
      <label>Content</label>
      <textarea
        v-model="content"
        rows="12"
        required
        placeholder="One detail you still remember"
      ></textarea>

      <div class="d-flex justify-content-end gap-3 my-2">
        <button class="form-btn">Publish</button>
        <router-link :to="{name:'home'}" class="secondary">
          Cancel
        </router-link>
      </div>
    </form>
  </div>
</template>

<script>
import Navbar from "../components/Navbar";
import useCollection from "@/composables/useCollection";
import { ref, watch } from "vue";
import { timestamp } from "@/firebase/config";
import { useRouter } from "vue-router";
import getUser from "@/composables/getUser";
export default {
  components: { Navbar },
  setup(){
    let title =ref("");
    let content =ref("");
    let {user} = getUser();
    let router = useRouter();
    let {error,createDoc} = useCollection("posts");
    let addPost = async()=>{
      let postData = {
        title:title.value,
        content:content.value,
        name:user.value.displayName,
        userId:user.value.uid,
        created_at:timestamp()
      }
      await createDoc(postData);
      router.push('/home');
    }
    watch(user,()=>{
      if(!user.value){
        router.push({name:'Welcome'})
      }
    })
    
    return {error,title,content,addPost};
   
  }
};
</script>

<style>
.form-btn {
  background-color: #5f9ea0;
  padding: 10px 13px;
  border-radius: 20px;
  border: none;
  color: white;
}
.secondary {
  background-color: transparent;
  padding: 10px 13px;
  border-radius: 20px;
  border: 1px solid aliceblue;
  text-decoration: none;
  outline: none;
  color: black;
}

label {
  margin: 10px 0;
}
</style>
