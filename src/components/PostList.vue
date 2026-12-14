<template>
  <div class="title">
    <h1 class="fw-bolder">Recent Posts</h1>
    <p>
     Fresh insights for curious minds. Join in and publish your first post.
    </p>
  </div>
  <div v-if="posts.length > 0">
    <div v-for="post in formattedPosts" :key="post.id">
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
import { computed } from "vue";
import {formatDistanceToNow} from "date-fns";
export default {
  components: {
    Spinner,
    SinglePost,
  },
  setup() {
    let { error, posts, load } = getPosts();
    load();
    let formattedPosts = computed(()=>{
      return posts.value.map((post)=>{
        let formatTime = formatDistanceToNow(post.created_at.toDate())
          return {...post, created_at:formatTime}
        
      })
    })

    
    return { error, posts, formattedPosts };
  },
};
</script>

<style>
.title {
  width: 1100px;
  margin: auto;
}

</style>
