import { db } from "@/firebase/config";
import { ref } from "vue";
let getPosts = () => {
  let posts = ref([]);
  let error = ref("");
  let load =() => {
    try {
       db.collection("posts").orderBy("created_at","desc").onSnapshot((snap)=>{
          let results = [];
           snap.docs.forEach((doc)=>{
          let document={...doc.data(),id:doc.id}
          doc.data().created_at && results.push(document);
        })
        posts.value = results; 
      });
      
    } catch (err) {
        error.value = err.message;
    }
  };
  return {error,posts,load};
};

export default getPosts;
