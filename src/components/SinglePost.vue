<template>
  <div class="card-post">
    <h5 class="post-title">{{ post.title }}</h5>
    <h6 class="owner">
      {{ post.name }} | {{ post.email }} | {{ post.created_at + " " + "ago" }}
    </h6>
    <p class="body">
      {{ cutBodyPost }}
    </p>
    <div class="d-flex justify-content-end">
      <router-link :to="{ name: 'Detail', params: { id: post.id } }">
        <button class="btnRead">Read</button>
      </router-link>
      <button v-if="isOwner" @click="remove(post.id)" class="btnDelete">
        Delete
      </button>
    </div>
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
    // Check Owner For Delete Post
    let isOwner = computed(() => {
      return props.post.userId === user.value?.uid;
    });

    let cutBodyPost = computed(() => {
      return props.post.content.substring(0, 200) + ". . .";
    });
    let remove = async (id) => {
      try {
        await db.collection("posts").doc(id).delete();
        console.log("Successfully deleted");
      } catch (err) {
        error.value = err.message;
      }
    };

    return { isOwner, remove, cutBodyPost, user };
  },
};
</script>

<style>
.card-post {
  width: 1100px;
  margin: 20px auto;
  padding: 25px;
  background: #d2e5e5;
  border-radius: 13px;
  box-shadow: 3px 5px 8px rgba(0, 0, 0, 0.08);
}

.post-title,
.owner {
  padding: 5px;
}

.btnRead {
  width: 70px;
  background-color: transparent;
  border: 1px solid #5f9ea0;
  padding: 10px;
  border-radius: 20px;
  margin: 0 15px;
}

.btnRead:hover {
  background-color: #5f9ea0;
  color: aliceblue;
  transition: 0.5s;
}
</style>
