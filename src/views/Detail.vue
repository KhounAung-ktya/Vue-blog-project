<template>
  <Navbar></Navbar>
  <div v-if="post">
    <div class="container detail">
      <h2 class="text-center">"{{ post.title }}"</h2>
      <p class="content">{{ post.content }}</p>

      <div class="d-flex justify-content-end my-2">
        <div>
          <h6 class="justify-content-end">Written By {{ post.name }}</h6>
          <p class="time">{{ formatTime + " " + "ago" }}</p>
        </div>
      </div>

      <div class="d-flex justify-content-end">
        <router-link :to="{ name: 'home' }" class="secondary">
          Back
        </router-link>
        <button v-if="isOwner" @click="remove" class="btnDelete">Delete</button>
      </div>
    </div>
  </div>
  <div v-else>
    <Spinner></Spinner>
  </div>
</template>

<script>
import Spinner from "../components/Spinner";
import getPostDetail from "@/composables/getPostDetail";
import Navbar from "../components/Navbar";
import { useRoute, useRouter } from "vue-router";
import { computed, watch } from "vue";
import getUser from "@/composables/getUser";
import { db } from "@/firebase/config";
import { formatDistanceToNow } from "date-fns";
export default {
  components: {
    Spinner,
    Navbar,
  },
  props: ["id"],
  setup() {
    let { user } = getUser();
    let route = useRoute(); //this.$route
    let router = useRouter();
    let { post, error, load } = getPostDetail(route.params.id);
    load();
    // Owner Checking
    let isOwner = computed(() => {
      return !!post.value && post.value.userId === user.value?.uid;
    });
    // Delete Post From Detail
    let remove = async () => {
      await db.collection("posts").doc(route.params.id).delete();
      router.push({ name: "home" });
      console.log("post deleted");
    };
    // timeFormat
    let formatTime = computed(() => {
      return formatDistanceToNow(post.value.created_at.toDate());
    });

    watch(user, () => {
      if (!user.value) {
        router.push("/");
      }
    });

    return { post, error, isOwner, remove, formatTime };
  },
};
</script>

<style>
.detail {
  padding: 30px;
}
.content {
  margin: 25px 0;
  word-spacing: 4px;
  text-indent: 50px;
  text-align: justify;
  font-size: 18px;
}

.btnDelete {
  width: 70px;
  background-color: transparent;
  border: 1px solid crimson;
  padding: 10px;
  border-radius: 20px;
  color: crimson;
}

.btnDelete:hover {
  background-color: crimson;
  color: aliceblue;
  transition: 0.5s;
}

.time {
  margin: 10px;
  font-size: 14px;
}
</style>
