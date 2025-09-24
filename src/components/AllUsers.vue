<template>
    <v-container>
       <!-- <h1> All Users({{ $store.getters.allUsersCount }}) </h1> 
       <h3> Seoul Users: {{ $store.getters.countOfSeoul }} ({{ $store.getters.percentOfSeoul }}) </h3> -->
        <!-- <h1> All Users({{ allUsersCount }}) </h1> 
        <h3> Seoul Users: {{ countOfSeoul }} ({{ percentOfSeoul }}) </h3> -->
        <h1> All Users({{ count }}) </h1> 
        <h3> Seoul Users: {{ seouls }} ({{ percent }}) </h3>
       <v-sheet class="pa-5" color="yellow-lighten-4" >
           <v-list >
            <!-- $표시는 main.js 파일에 있는 정보를 이용할 때 사용함 -->
               <!-- <v-list-item color="primary" 
                   v-for="(item,index) in $store.state.allUsers"
                   :key = 'index'
                   :value = item
               > -->
               <v-list-item color="primary" 
                   v-for="(item,index) in allUsers"
                   :key = 'index'
                   :value = item
               >
                
               <template v-slot:prepend>
                    <v-avatar color="yellow-darken-1">
                        <v-icon :icon="item.icon" color="white" />
                        <!-- <v-icon color="white">mdi-information</v-icon> -->
                    </v-avatar>
                </template> 
                
                 <v-list-item-title> {{ item.userId }}</v-list-item-title>
                 <v-list-item-subtitle class="mb-1 text-high-emphasis opacity-100" >
                      {{ item.name}}
                 </v-list-item-subtitle>
                 <v-list-item-subtitle class="text-high-emphasis">
                      {{ item.address}}
                </v-list-item-subtitle>

                <template v-slot:append>
                    <v-avatar>
                        <v-icon icon="mdi-message-text" color="yellow-darken-3"
                    >
                    </v-icon>
                    </v-avatar>
                </template>

               </v-list-item>
            </v-list>
       </v-sheet>
    </v-container>
</template>

<script>
import { mapState, mapGetters } from 'vuex'

 export default {
    data() {
        return {
            // allUsers:[
            //     {userId: 'hoza123', password: '123', name: 'Hoza', address: 'Seoul', src:'https://goo.gl/oqLfJR', icon: 'mdi-clock' },
            //     {userId: 'max123', password: '456', name: 'Max', address: 'Berlin', src:'https://goo.gl/Ksk9B9',icon: 'mdi-account'},
            //     {userId: 'lego123', password: '789', name: 'Lego', address: 'Busan', src:'https://goo.gl/x7SpCD', icon: 'mdi-flag'}
            // ]
        }
    },
    computed: {
    //    ...mapGetters(['allUsersCount', 'countOfSeoul', 'percentOfSeoul'])
       ...mapGetters({
          count: 'allUsersCount', 
          seouls: 'countOfSeoul', 
          percent:  'percentOfSeoul'
       }),

       ...mapState(['allUsers'])
    },
    mounted() {
    //    this.$store.state.allUsers.push(users);
    }
 }

</script>


<style>

</style>