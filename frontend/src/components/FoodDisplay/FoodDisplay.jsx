import React, { useContext, useState } from 'react'
import { StoreContext } from '../context/StoreContext'
import FoodItem from '../FoodItem/FoodItem'
import './FoodDisplay.css'

const FoodDisplay = ({category}) => {

    const {food_list} = useContext(StoreContext)
    const [vegFilter, setVegFilter] = useState('all')

    const getFilteredFoods = () => {
        return food_list.filter((item) => {
            const categoryMatch = category === "All" || category === item.category;
            let vegMatch = true;
            
            if (vegFilter === 'veg') {
                vegMatch = item.isVeg === true;
            } else if (vegFilter === 'nonveg') {
                vegMatch = item.isVeg === false;
            }
            
            return categoryMatch && vegMatch;
        });
    }

  return (
    <div className='food-display' id='food-display'>
       <h3>Top Dishes near you</h3>
       <div className='food-display-filter'>
            <button 
                className={`filter-btn ${vegFilter === 'all' ? 'active' : ''}`}
                onClick={() => setVegFilter('all')}
            >
                All
            </button>
            <button 
                className={`filter-btn ${vegFilter === 'veg' ? 'active' : ''}`}
                onClick={() => setVegFilter('veg')}
            >
                Veg
            </button>
            <button 
                className={`filter-btn ${vegFilter === 'nonveg' ? 'active' : ''}`}
                onClick={() => setVegFilter('nonveg')}
            >
                Non-Veg
            </button>
       </div>
       <div className="food-display-list">
        {getFilteredFoods().map((item,index)=>{
          return <FoodItem key={index} id={item._id} name={item.name} description={item.description} price={item.price} image={item.image} isVeg={item.isVeg} spiceLevel={item.spiceLevel}/>
        })}
       </div>
    </div>
  )
}

export default FoodDisplay
