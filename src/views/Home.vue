<template>
  <Navbar></Navbar>
</template>

<script>

import userAccount from '@/composables/userAccount';
import Navbar from '../components/Navbar'
import { watch } from 'vue';
import { useRouter } from 'vue-router';
export default {
  components: { Navbar },
   setup(){
    let {user} = userAccount();
    let router = useRouter();
    watch(user,()=>{
        if(!user.value){
            router.push("/");
        }
    })
  }

}
</script>
