import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchRecipes,addRecipe,deleteRecipe,updateRecipe } from './Redux/slice'


function App() {

  const dispatch = useDispatch()
  const {recipes,loading,error}=useSelector(state=>state.recipeReducer)

  const [search,setSearch]=useState('')
  const [name,setName]=useState('')
  const [image,setImage]=useState('')
  const [cuisine,setCuisine]=useState('')
  const [editId,setEditId]=useState(null)

  useEffect(()=>{
    dispatch(fetchRecipes())
  },[dispatch])

  const handleSubmit = (e) => {
    e.preventDefault()

    if(editId){
      dispatch(updateRecipe({
        id:editId,name:name,image:image,cuisine:cuisine
      }))
      setEditId(null)
    }
    else{
      dispatch(addRecipe({
        id:Date.now(),name:name,image:image,cuisine:cuisine
      }))
    }
    setName('')
    setImage('')
    setCuisine('')
  }

  const handleEdit=(item)=>{
    setEditId(item.id)
    setName(item.name)
    setImage(item.image)
    setCuisine(item.cuisine)
  }
  const handleCancel = () => {
  setEditId(null)
  setName('')
  setImage('')
  setCuisine('')
}
  const filteredRecipes = recipes.filter(item=>
    item.cuisine.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <h1>Recipes App</h1>

      <input type="text" placeholder="Search by cuisine" value={search}  onChange={e=>setSearch(e.target.value)}/>
      <h2>{editId?'Edit Recipe'
       : 'Add Recipe'}</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Recipe Name" value={name} onChange={e=>setName(e.target.value)} required/>
        <input type="text" placeholder="Image URL" value={image} onChange={e=>setImage(e.target.value)} required />
        <input type="text" placeholder="Cuisine" value={cuisine} onChange={e=>setCuisine(e.target.value)} required />
        <button type="submit">{editId ?'Update Recipe' : 'Add Recipe'}</button>
        {editId && <button type="button" className='btn btn-' onClick={handleCancel}>Cancel</button>}
      </form>

      

      <h2>-----All Recipes-----</h2>
            <div className='text-center mt-4'> 
            {loading && <h1>Loading...</h1>}
            {error && <h1>{error}</h1>}
            </div>
    <div className="container mt-4">
     <div className="row">
      {filteredRecipes.map(item=>(
       <div className="col-md-4 mb-4" key={item.id}>
         <div className="card">
          <img src={item.image} className="card-img-top"/>
          <div className="card-body">
          <h5 className="card-title">{item.name}</h5>
          <p className="card-text">{item.cuisine}</p>
          <button className="btn btn-primary" onClick={()=>handleEdit(item)}>Edit</button>
            <button className="btn btn-danger ms-2" onClick={()=>dispatch(deleteRecipe(item.id))}>Delete</button>
          </div>
        </div>
      </div>
     ))}
    </div>
  </div>

    </div>
  )
}

export default App
