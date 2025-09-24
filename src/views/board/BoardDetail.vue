
<template>
    <v-sheet class="text-center mt-5 pa-5 mx-auto"
              max-width="600"
              elevation="5"
              rounded="lg"
              width="100%"
              max-height="700" 
     >
        <h2 class="text-h5 text-orange font-weight-bold"> 상세 내용 </h2>
         ID: {{  boardId  }},  boardTitle: {{  boardTitle }}
         <v-divider class="mt-4 mb-4"/>  
         <v-sheet align="center" class="text-right ma-3"> 
            <v-btn density="compact" class="mr-2">목록</v-btn>  
            <v-btn density="compact" class="mr-2" @click="modifyContent">수정</v-btn>  
            <v-btn density="compact" class="mr-2">삭제</v-btn>  
        </v-sheet> 
         <v-sheet class="overflow-y-auto mx-auto" 
                  v-scroll.self="onScroll"
                  height="500" 
         >
            <v-textarea 
                      :model-value="boardContent1" 
                      auto-grow
                      :readonly="textReadOnly"
            ></v-textarea>
 
             <p> aaaa </p>

             <v-textarea 
                      :model-value="boardContent2" 
                      auto-grow
                      :readonly="textReadOnly"
            ></v-textarea>
         </v-sheet> 
        <v-sheet align="center" class="text-center ma-3"> 
            <v-btn density="compact" class="mr-2">저장 </v-btn> 
        </v-sheet> 
  
 
    </v-sheet>
   
</template>
 
<script setup> 

import { ref, onMounted, onBeforeMount, watch } from 'vue'
import { useRoute } from 'vue-router' 
import axios from 'axios'

const loading = ref(null)
const error = ref(null)
const route = useRoute() 

const boardId = route.params.boardId
 
const boardTitle = route.query.boardTitle
const counter = ref(0);
let boardContent = ref(null);
let boardContent1 = ref(null);
let boardContent2 = ref(null);
let textReadOnly = ref(true);

    onBeforeMount( () => {
       console.log("onBeforeMount==>",boardTitle) 
    })

    onMounted( () => {
       console.log("onMounted==>",boardId)  
       fetchBoard(boardId)
    })

    const stopWatcher = watch(counter, (newValue, oldValue) => {
    console.log(`counter 값이 ${oldValue}에서 ${newValue}로 변경되었습니다.`);
    // 여기서 API 호출 등 원하는 로직을 추가할 수 있습니다.
    });

    const scrollInvoked = ref(0)
    function onScroll () {
        scrollInvoked.value++
    }

    // 특정 액션을 통해 counter 값을 변경
    setTimeout(() => {
    counter.value++;
    }, 2000);
     
    async function fetchBoard(val) {
       console.log(" This Is fetchBoard => " , val  )
 
       await axios.get(`http://localhost:9091/board/${val}`,
                {
                    params: { boardTitle: 'test'}
                }
            )
            .then( res => {
                // console.log( "res == ", res.data.content )

                boardContent1.value = res.data.content.substr(0,1000)
                boardContent2.value = res.data.content.substr(1000,2000)
                // console.log( "res == ", boardContent )

                    
              })
            .catch( err => {
                   console.log("err==>", err )
            })
            .then( () => {
                
            })
    }

    const modifyContent = () => {

        textReadOnly.value = false;
    }
  
</script>


<style scoped>
  

</style>

