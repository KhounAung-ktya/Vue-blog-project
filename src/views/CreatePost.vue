<template>
  <Navbar></Navbar>
  <div class="create-post">
    <header>
      <h2 class="fw-bolder">Create a post</h2>
      <p>
        Title and body are enough. The post is public as soon as you publish.
      </p>
    </header>
    <form>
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
        v-model="title"
        rows="12"
        required
        placeholder="One detail you still remember"
      ></textarea>

      <div class="d-flex justify-content-end gap-3 my-2">
        <button class="form-btn">Publish</button>
        <button class="secondary">Cancel</button>
      </div>
    </form>
  </div>
</template>

<script>
import userAccount from "@/composables/userAccount";
import Navbar from "../components/Navbar";
import { useRouter } from "vue-router";
import { watch } from "vue";
export default {
  components: { Navbar },
  setup(){
    let {user} = userAccount();
    let router = useRouter();
    watch(user,()=>{
        if(!user.value){
            router.push("/");
        }
    })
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
}

label {
  margin: 10px 0;
}
</style>
