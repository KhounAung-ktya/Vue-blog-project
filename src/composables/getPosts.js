import { db } from "@/firebase/config";
import { ref } from "vue";

let getPosts = () => {
  let posts = ref([]);
  let loading = ref(true);
  let error = ref("");

  let load = () => {
    let unsubscribe = db.collection("posts").orderBy("created_at", "desc").onSnapshot(
        (snap) => {
          let results = [];
          snap.docs.forEach((doc) => {
            let document = { ...doc.data(), id: doc.id };
            doc.data().created_at && results.push(document);
          });
          posts.value = results;
          loading.value = false;
        },
        (err) => {
          error.value = err.message;
          loading.value = false;
        },
      );
    return unsubscribe;
  };

  return { error, posts, load, loading };
};

export default getPosts;
