<template> 
  <v-sheet class="mt-7 pa-5 text-center mx-auto"
           elevation="7"
           max-width="600"
           rounded="lg"
           width="100%"
  >
     <div>
         <h2 class="text-h4 font-weight-black text-orange">
            Log In
         </h2>
         <v-form class="mt-5 pa-3">
            <v-text-field v-model="userId" label="UserId"/>
            <v-text-field v-model="userPwd" label="Password"/>
         </v-form>
         {{ data }}
     </div>
     <v-divider class="mb-4"> </v-divider>
     <div class="text-end">
        <v-btn class="text-none mr-2" color="orange-lighten-3" variant="flat" 
               width="90" rounded @click="login">
            Log-in
        </v-btn>
        <v-btn class="text-none" color="red-lighten-3" variant="flat" width="90" rounded>
            가입
        </v-btn>
     </div>
  </v-sheet>
</template>

<script setup >
   import { ref  } from 'vue';
   import axios from 'axios';

   const data = ref(null);
   const err = ref(null);

   const userId = ref(null);
   const userPwd = ref(null);
   
   const login = async() => {
     console.log("LOGIN =====>") 

    //  try{
    //     const response = await axios.get('http://localhost:9091/board/list');
    //     data.value = response.data;

    //  }catch(err) {
    //     error.value = "데이타를 불러오는 중 오류가 발생했습니다."
    //     console.error("API 요청 오류: ", err)
    //  }

    axios.get("http://localhost:9091/board/list")
         .then( (response) => {
            data.value = response.data

         })
         .catch( err => {
            err.value = "데이타를 불러오는 중 오류가 발생했습니다."
            console.error("API 요청 오류: ", err )
         })
         .then( () => {
            
         })
       
    //  // GET 요청 예시
    //   axios.get('https://jsonplaceholder.typicode.com/posts') // 데이터를 가져올 API URL
    //     .then(response => {
    //       // 요청 성공 시
    //       this.posts = response.data; // response.data에 가져온 데이터가 들어있습니다.
    //       console.log(response.data);
    //     })
    //     .catch(error => {
    //       // 요청 실패 시
    //       this.error = '게시글을 불러오지 못했습니다.';
    //       console.error(error);
    //     });
   }
</script>

<style scoped>

</style>