import { createStore } from 'vuex'

export default createStore({
  state: {

     allUsers:[
                {userId: 'hoza123', password: '123', name: 'Hoza', address: 'Seoul', src:'https://goo.gl/oqLfJR', icon: 'mdi-clock' },
                {userId: 'max123', password: '456', name: 'Max', address: 'Berlin', src:'https://goo.gl/Ksk9B9',icon: 'mdi-account'},
                {userId: 'lego123', password: '789', name: 'Lego', address: 'Busan', src:'https://goo.gl/x7SpCD', icon: 'mdi-flag'}
            ]

  },
  getters: {
//     allUsersCount: function(state) {
//        return state.allUsers.length 
//     },
    allUsersCount: state => {
       return state.allUsers.length 
    },
    countOfSeoul: state => {
       let count = 0;
       state.allUsers.forEach(user => {
          if( user.address == 'Seoul') count++ 
       })

       return count
    },
    percentOfSeoul: (state,getters) => {
       return Math.round(  getters.countOfSeoul /getters.allUsersCount * 100) + '%'
    }
    
  },
  //mutations->동기화됨, state를 변화시킬 때 사용
  mutations: {
    addUsers: (state, payload) => {
      state.allUsers.push(payload)
    }
  },
  
  //actions-> 비동기화됨, 비즈니스로직을 작성할 때 사용
  actions: {
     addUsers: ( { commit }, payload ) => {
        commit( 'addUsers', payload )
     }
  },
  modules: {
  }
})
