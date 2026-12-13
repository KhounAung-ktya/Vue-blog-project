<template>
  <div class="card-post">
    <h5 class="post-title">{{ post.title }}</h5>
    <h6 class="owner">Card subtitle</h6>
    <p class="body">
      {{ cutBodyPost }}
    </p>
    <router-link :to="{ name: 'Detail', params:{id:post.id} }">
      <button class="btn btn-outline-secondary rounded-5 me-2">Read</button>
    </router-link>
    <button v-if="isOwner" @click="remove(post.id)" class="btn btn-outline-danger  rounded-5">delete</button>
  </div>
</template>

<script>
import getUser from "@/composables/getUser";
import { db } from "@/firebase/config";
import { computed, ref } from "vue";

export default {
  props: ["post"],
  setup(props) {
    let { user } = getUser();
    let error = ref(null);
    let isOwner = computed(() => {
      return props.post.userId === user.value?.uid;
    });

    let cutBodyPost = computed(() => {
        return props.post.content.substring(0,200) + ". . ."
    });
    let remove = async (id) => {
      try {
        await db.collection("posts").doc(id).delete();
        console.log("Successfully deleted");
      } catch (err) {
        error.value = err.message;
      }
    };

    return { isOwner, remove, cutBodyPost };
  },
};
</script>

<style>
.card-post {
  width: 1000px;
  margin: 20px auto;
  padding: 25px;
  background: #d2e5e5;
  border-radius: 13px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}
</style>
