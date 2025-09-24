<template>
    <v-sheet class="text-center mt-5 pa-5 mx-auto"
             max-width="600"
             elevation="5"
             rounded="lg"
             width="100%"
    >
       <h2 class="text-h5 text-orange font-weight-bold">게시판 </h2>
       <v-divider class="mt-4 mb-4"/>

       <v-container> 
        <v-row>
            <v-col cols="12" md="4">
                <v-select v-model="searchType" 
                          :items="srchItems"
                          item-title="type"
                          item-value="typeValue"
                          label="선택" 
                          :hint="'${searchType.type}, ${searchType.typeValue}'"
                          persistent-hint
                          return-object 
                          single-line
                />
            </v-col>
            <v-col cols="12" md="4">
                <v-text-field label="검색 내용" v-model="keyword"/>
            </v-col>
            <v-col cols="12" md="4">
                <v-btn text="검색" @click="srchBoardList"/>
            </v-col>
        </v-row> 
       </v-container>
       <v-container>
          <v-data-table class="text-caption"
                        :headers="headers"
                        :items="boardList"
                        :item-value="id"
                        density="compact"
                        hide-default-footer="false"
                        hover
          >
            <template v-slot:item="{item}">
               <tr class="text-start" @click="listClick(item)">
                <td>{{ item.id }}</td>
                <td>{{ item.title }}</td>
                <td>{{ item.writer }}</td>
               </tr>
            </template>

          </v-data-table>
       </v-container>
       <v-container>
         <v-row>
            <v-col> 페이지 네이션 </v-col>
         </v-row>
       </v-container>
       <!-- 댓글  -->
       <v-sheet >
        <v-expansion-panels >
    <v-expansion-panel >
      <v-expansion-panel-title >
        <v-row no-gutters>
          <v-col class="d-flex justify-center" cols="12">
            댓글(전체)
          </v-col>
        </v-row>
        
      </v-expansion-panel-title>
      <v-expansion-panel-text>
          댓글 내용
      </v-expansion-panel-text>
    </v-expansion-panel>
    </v-expansion-panels>
    <!-- ---------- -->
       </v-sheet>
    </v-sheet>
     
</template>

<script setup>
  import { ref, shallowRef } from 'vue' 
  import axios from 'axios'
  import { useRouter } from 'vue-router'

//   const searchType = ref('') 
  const searchType = shallowRef({ type: '제목', typeValue: '1'})

  const router = useRouter();

  const srchItems = [ 
     { type: '제목', typeValue: '1' }, 
     { type: '내용', typeValue: '2' }, 
     { type: '작성자', typeValue: '3'}
    ]

  const keyword = ref('')
  
  const headers = [
    {title: 'ID', key: 'id', align: 'center'},
    {title: '제 목', key: 'title', align: 'center'},
    {title: '작성자', key: 'writer', align: 'center'}
  ]

  //   const boardList = ref(null)
//   const boardList = [
//     {id: 'E001', title: '글 제목1', writer: '작성자1'},
//     {id: 'E001', title: '글 제목1', writer: '작성자1'},
//     {id: 'E001', title: '글 제목1', writer: '작성자1'}
//   ]

   const boardList = ref([])

  const srchBoardList = async() => {
     console.log(" + srchBoardList + ")
     console.log(" searchType ==> ", searchType.value.typeValue )
     console.log(" keyword ==> ", keyword.value )
 
        await axios.get( 
            "http://localhost:9091/board/list",
            { 
              params: { searchType: searchType.value.typeValue,
                        keyword: keyword.value
                      }
              
            }
        )
        .then( (response) => {
             boardList.value = response.data
        })
        .catch( err => {

        })
        .then( () => {

        })

  }

  const listClick = (item) => {
    console.log( "listClick:: item.id ==>" , item.id )
     console.log( "listClick:: item ==>" , item)

    router.push({ name: 'BoardDetail', 
                  params: { boardId: item.id },
                  query: {
                            boardTitle: item.title
                         },
              
                  
               })
 
  }
   

</script>

<style scoped>

</style>