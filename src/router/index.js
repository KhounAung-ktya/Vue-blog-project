import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import Welcome from "@/views/Welcome.vue";
import CreatePost from "@/views/CreatePost.vue";
import { auth } from "@/firebase/config.js";
import Detail from "@/views/Detail.vue";

const routes = [
  {
    path: "/",
    name: "Welcome",
    component: Welcome,
     beforeEnter(to,from,next){
      let user = auth.currentUser;
      if(!user){
        next();
      }else{
        next({name:"home"})
      }
    }
  },

  {
    path: "/home",
    name: "home",
    component: Home,
    beforeEnter(to,from,next){
      let user = auth.currentUser;
      if(user){
        next();
      }else{
        next({name:"Welcome"})
      }
    }
  },

  {
    path: "/createPost",
    name: "CreatePost",
    component: CreatePost,
     beforeEnter(to,from,next){
      let user = auth.currentUser;
      if(user){
        next();
      }else{
        next({name:"Welcome"})
      }
    }
  },

  {
    path: "/detail/:id",
    name: "Detail",
    component: Detail,
    props:true,
     beforeEnter(to,from,next){
      let user = auth.currentUser;
      if(user){
        next();
      }else{
        next({name:"Welcome"})
      }
    }
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;
