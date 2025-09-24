<template>
    <v-container>
        <h1> Sign Up</h1>
        <v-form fast-fail ref="form" @submit.prevent="submit">
        <v-text-field
            v-model="state.name"
            :rules="firstNameRules"
            label="First name"
        ></v-text-field>

        <v-text-field
            v-model="state.email"
            :rules="emailRules"
            label="email"
        ></v-text-field>
 
         <v-container>
            <v-row align="center" justify="center">
                <v-col cols="auto">
                    <v-btn class="mt-4" type="submit" block>
                        Submit
                    </v-btn>
                               
                </v-col>
                <v-col cols="auto">
                     <v-btn
                            class="mt-4"
                            color="success"
                            block
                            @click="validate"
                    >
                        Validate
                    </v-btn>
                </v-col>
                <v-col cols="auto">
                    <v-btn
                        class="mt-4"
                        color="error"
                        block
                        @click="reset"
                    >
                        Reset Form
                    </v-btn>
                </v-col>
                <v-col cols="auto">
                    <v-btn
                        class="mt-4"
                        color="warning"
                        block
                        @click="resetValidation"
                    >
                       Reset Validation
                    </v-btn> 
                </v-col>
            </v-row>
         </v-container> 
      
        </v-form> 

    </v-container>
</template>

<script setup>
  import { ref } from 'vue'
  import { reactive } from 'vue'
  import { useStore } from 'vuex'
  
    const store = useStore();
    const form = ref()

    const initialState = {
        name: '',
        email: '',
        select: null,
        checkbox: null,
    }

    const state = reactive({
        ...initialState,
    })

//   const firstName = ref('')
  const firstNameRules = [
    value => {
      if (value?.length >= 3) return true
      return 'First name must be at least 3 characters.'
    },
  ]

//   const lastName = ref('123')
  const lastNameRules = [
    value => {
      if (/[^0-9]/.test(value)) return true
      return 'Last name can not contain digits.'
    },
  ]
 
  const emailRules = [
      value => {
         if (/^[a-z.-]+@[a-z.-]+\.[a-z]+$/i.test(value)) return true

         return 'Must be a valid e-mail.'
      }, 
  ]      

    function reset () {
        form.value.reset() 
    }

    async function validate () {
        const { valid } = await form.value.validate()

        if (valid) alert('Form is valid')
    }

   function resetValidation () {
    form.value.resetValidation()
   }

   async function submit (event) {
    // loading.value = true
    const results = await event
    // loading.value = false
    alert(JSON.stringify(results, null, 2))

    console.log("results:", results.valid);

    // store 
    let payload = {userId: 'TTTTT', 
                   password: '123', 
                   name: 'Hoza', 
                   address: 'Seoul', 
                   src:'https://goo.gl/oqLfJR', 
                   icon: 'mdi-clock' }
    
    //mutations->동기화됨, state를 변화시킬 때 사용
    // store.commit('addUsers', payload)

    //actions-> 비동기화됨, 비즈니스로직을 작성할 때 사용
    store.dispatch('addUsers', payload)
   
  }

</script>

<style>

</style>