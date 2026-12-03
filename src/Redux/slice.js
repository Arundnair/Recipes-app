import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

export const fetchRecipes = createAsyncThunk('recipes/fetchRecipes',async () => {
    const response = await fetch('https://dummyjson.com/recipes')
    if (!response.ok) {
      throw new Error('Failed to fetch recipes')
    }
    const data = await response.json()
    return data.recipes
  }
)

const recipeSlice = createSlice({
  name: 'recipes',
  initialState: {
    recipes: [],
    loading: false,
    error: null
  },
  reducers: {
    addRecipe:(state,action) => {
      state.recipes.push(action.payload)
    },
    deleteRecipe:(state,action) => {
      state.recipes=state.recipes.filter(recipe=>recipe.id!== action.payload)
    },
    updateRecipe: (state, action) => {
      const index = state.recipes.findIndex(recipe=> recipe.id === action.payload.id)
      if (index!==-1) {
        state.recipes[index]=action.payload
      }
    }
  },
  extraReducers:(builder) => {
    builder.addCase(fetchRecipes.pending,(state)=>{
        state.loading=true
        state.error=null
      })
    builder.addCase(fetchRecipes.fulfilled,(state,action)=>{
        state.loading=false
        state.recipes=action.payload
      })
    builder.addCase(fetchRecipes.rejected,(state,action) => {
        state.loading=false
        state.error=action.error.message
      })
  }
})

export const {addRecipe,deleteRecipe,updateRecipe} = recipeSlice.actions

export default recipeSlice.reducer
