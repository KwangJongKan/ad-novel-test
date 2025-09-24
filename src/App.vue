<template>

  <v-app>
    <v-layout>
      <v-app-bar color="primary">
        <v-app-bar-nav-icon variant="text" @click.stop="drawer = !drawer"></v-app-bar-nav-icon>

        <v-toolbar-title>My files</v-toolbar-title>

        <template v-if="$vuetify.display.mdAndUp">
          <v-btn icon="mdi-magnify" variant="text"></v-btn>

          <v-btn icon="mdi-filter" variant="text"></v-btn>
        </template>

        <v-btn icon="mdi-dots-vertical" variant="text"></v-btn>
      </v-app-bar>

      <v-navigation-drawer
        v-model="drawer"
        :location="$vuetify.display.mobile ? 'bottom' : undefined"
        temporary
      >
        <v-list density="compact">
          <v-list-subheader>REPORTS</v-list-subheader>

          <v-list-item
            v-for="(item, i) in items"
            :key="i"
            :value="item"
            color="primary"
            @click="clickRoute(item)"
          >
            <template v-slot:prepend>
              <v-icon :icon="item.icon"></v-icon>
            </template>

            <v-list-item-title v-text="item.title"></v-list-item-title>
          </v-list-item>
        </v-list>
      </v-navigation-drawer>

      <v-main style="height: 500px;">
        
        <router-view>

        </router-view>
      </v-main>
    </v-layout>
  </v-app>
</template>
<!-- <script setup>
  import { ref, watch } from 'vue'

  // const items = [
  //   {
  //     title: 'Foo',
  //     value: 'foo',
  //   },
  //   {
  //     title: 'Bar',
  //     value: 'bar',
  //   },
  //   {
  //     title: 'Fizz',
  //     value: 'fizz',
  //   },
  //   {
  //     title: 'Buzz',
  //     value: 'buzz',
  //   },
  // ]
 
  // watch(group, () => {
  //   drawer.value = false
  // })
</script> -->

<script>
   export default {
    props: {
      source: String
    },
     data() {
       return {
          drawer: false,
          group: null,
          items: [
            {
              title: 'Home',
              value: 'home',
              linkAddrName: 'home'
            },
            {
              title: 'About',
              value: 'about',
              linkAddrName: 'about'
            },
            {
              title: 'Users',
              value: 'users',
              linkAddrName: 'users'
            },
            {
              title: 'LogIn',
              value: 'login',
              linkAddrName: 'logIn'
            },
            {
              title: 'Board',
              value: 'board',
              linkAddrName: 'board'
            }
          ]
       }
     },
     watch: {
        group() {
           drawer.value = false
        }
     },
     methods: {
      clickRoute(item) {
        console.log("e-->", item.linkAddrName )  
        this.$router.push({name: item.linkAddrName})
      }
     }
   }
   
</script>