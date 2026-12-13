<template>
  <div class="title">
    <h1 class="fw-bolder">Latest Posts</h1>
    <p>
      Anyone can read. Signed-in users can publish immediately, even before they
      verify email.
    </p>
  </div>
  <div v-if="posts.length > 0">
    <div v-for="post in posts" :key="post.id">
      <SinglePost :post="post"></SinglePost>
    </div>
  </div>

  <div v-else>
    <Spinner></Spinner>
  </div>
</template>

<script>
import Spinner from "./Spinner";
import SinglePost from "./SinglePost";
import getPosts from "@/composables/getPosts";
export default {
  components: {
    Spinner,
    SinglePost,
  },
  setup() {
    let { error, posts, load } = getPosts();
    load();

    return { error, posts };
  },
};
</script>

<style>
.title {
  width: 1000px;
  margin: auto;
}
</style>
