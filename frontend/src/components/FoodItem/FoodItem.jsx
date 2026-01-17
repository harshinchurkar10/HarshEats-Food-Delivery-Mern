import React, { useContext } from "react";
import { assets } from "../../assets/assets";
import "./FoodItem.css";
import { StoreContext } from '../context/StoreContext';

const FoodItem = ({ id, name, price, description, image, isVeg, spiceLevel }) => {
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext);

  const getSpiceBadgeColor = () => {
    switch(spiceLevel) {
      case 'mild':
        return '#22c55e';
      case 'hot':
        return '#ef4444';
      default:
        return '#f97316';
    }
  }

  return (
    <div className="food-item">
      <div className="food-item-img-container">
        <img src={image} className="food-item-image" alt="" />
        {spiceLevel && (
          <div className="spice-badge" style={{backgroundColor: getSpiceBadgeColor()}}>
            {spiceLevel.charAt(0).toUpperCase() + spiceLevel.slice(1)}
          </div>
        )}

        {!cartItems[id] ? (    //changes made 
          <img
            className="add"
            src={assets.add_icon_white}
            onClick={() => addToCart(id)}
            alt=""
          />
        ) : (
          <div className="food-item-counter">
            <img
              onClick={() => removeFromCart(id)}
              src={assets.remove_icon_red}
              alt=""
            />
            <p>{cartItems[id]}</p>
            <img
              onClick={() => addToCart(id)}
              src={assets.add_icon_green}
              alt=""
            />
          </div>
        )}
      </div>
      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
          <div className="star">
            <img src={assets.rating_starts}  alt="" /> 
          </div>
        </div>
        <p className="food-item-desc">{description}</p>
        <p className="food-item-price">${price}</p>
      </div>
    </div>
  );
};

export default FoodItem;
