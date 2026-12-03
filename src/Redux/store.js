import { configureStore } from '@reduxjs/toolkit'
import recipeReducer from './slice'

export const recipeStore=configureStore({
  reducer:{
    recipeReducer:recipeReducer
  }
})