<template>
  <Navbar></Navbar>
  <div v-if="post">
    <div class="container">
      <h2 class="text-center">{{ post.title }}</h2>
      <p id="content">{{ post.content }}</p>

      <div class=" d-flex justify-content-end ">
        <router-link :to="{name:'home'}" class="secondary">
          Back
        </router-link>
        <button>Delete</button>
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
export default {
  components: {
    Spinner,
    Navbar,
  },
  props: ["id"],
  setup(props) {
    let route = useRoute(); //this.$route
    let router = useRouter();
    let { post, error, load } = getPostDetail(route.params.id);
    load();

    return { post, error };
  },
};
</script>

<style>
</style>
