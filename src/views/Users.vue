<template>
    <v-container> 
        <v-row justify="center">
            <v-col cols="12" md="6"> 
                <v-card color="red-lighten-5">
                          <AllUsers />
                </v-card>
            </v-col>
            <v-col cols="12" md="6"> 
                <v-card  color="green-lighten-5"> 
                    <SignUp  />
                </v-card>
            </v-col>
        </v-row>  
    </v-container>
    
</template>11
 111
<script>
  import AllUsers from '@/components/AllUsers.vue'
  import SignUp from '@/components/SignUp.vue'

  export default {
    components: { AllUsers, SignUp }

  }
</script>

<style>

</style>