<template>
  <div class="title">
    <h1 class="fw-bolder">Recent Posts</h1>
    <p>
      Fresh insights for curious minds. Join in and publish your first post.
    </p>
  </div>

  <div v-if="loading">
    <Spinner></Spinner>
  </div>

  <div v-else-if="!loading && posts.length === 0" class="empty">
    <h6>
      Nothing here yet. Be the first to share your story.
      <router-link :to="{ name: 'CreatePost' }" class="addPost">
        Write a post
      </router-link>
    </h6>
  </div>

  <div v-else>
    <div v-for="post in formattedPosts" :key="post.id">
      <SinglePost :post="post"></SinglePost>
    </div>
  </div>
</template>

<script>
import Spinner from "./Spinner";
import SinglePost from "./SinglePost";
import getPosts from "@/composables/getPosts";
import { computed, onUnmounted } from "vue";
import { formatDistanceToNow } from "date-fns";
export default {
  components: {
    Spinner,
    SinglePost,
  },
  setup() {
    let { error, posts, load, loading } = getPosts();
    // load() returns the onSnapshot unsubscribe function
    let unsubscribe = load();
    onUnmounted(() => {
      unsubscribe();
    });
    let formattedPosts = computed(() => {
      return posts.value.map((post) => {
        let formatTime = formatDistanceToNow(post.created_at.toDate());
        return { ...post, created_at: formatTime };
      });
    });

    console.log(loading.value);

    return { error, posts, formattedPosts, loading };
  },
};
</script>

<style>
.title {
  width: 1100px;
  margin: auto;
}
.empty {
  width: 1100px;
  margin: 40px auto;
}
.addPost {
  text-decoration: none;
  outline: none;
  margin: 0 3px;
  color: black;
}
</style>
