import { db } from "@/firebase/config";
import { ref } from "vue";

let useCollection = (collection) => {
  let error = ref(null);
  let createDoc = async (doc) => {
    try {
      await db.collection(collection).add(doc);
    } catch (err) {
      console.log(err.message);
      error.value = "could not send the message";
    }
  };
  return { error, createDoc };
};

export default useCollection;
