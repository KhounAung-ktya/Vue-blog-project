<template>
  <Navbar></Navbar>
  <div class="container">
    <header>
      <h2 class="fw-bolder">Share Your Story</h2>
      <p>
        Add a title, write your thoughts, and publish. Everyone can read it right away.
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
        <button class="btnAdd">Publish</button>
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
        email:user.value.email,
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
.btnAdd {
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
  border: 1px solid #5f9ea0;
  text-decoration: none;
  outline: none;
  color: black;
  margin-right: 15px ;
}

.secondary:hover{
  background-color: #5f9ea0;
  color: aliceblue;
  transition: 0.5s;
}

.btnAdd:hover{
  opacity: 0.8;
  transition: 0.5s;
}

label {
  margin: 10px 0;
}
</style>
