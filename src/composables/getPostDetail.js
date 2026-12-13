import { db } from "@/firebase/config";
import { ref } from "vue";

let getPostDetail = (id) => {
  let post = ref("");
  let error = ref(null);
  let load = async () => {
    try {
      let doc = await db.collection("posts").doc(id).get();
      post.value = { id: doc.id, ...doc.data() };
    } catch (err) {
      error.value = err.message;
    }
  };

  return { post, error, load };
};
export default getPostDetail;
