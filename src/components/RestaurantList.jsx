import React, { useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";

const RestaurantList = ({setBranchName}) => {
  const [restaurants, setRestaurants] = useState([])

  useEffect(() => {
    (async() => {
      const result = await fetch('https://gist.githubusercontent.com/deliveroo-interviews/fc29b2ae38280bf30f4d022a68f96a86/raw/497f74503512fc1a873c9d9eb7d3a655ebadf138/web_restaurant_list.json')
      const data = await result.json()
      if (data.statusCode === 200) {
        console.log('restaurants', data);
        setRestaurants(data.body.restaurants)
        setBranchName(data.body.neighborhood)
      }
    })()
  },[])


  return (
    <div className="restaurants">
      <div className="container">
        <p className="restaurants__count">{restaurants?.length ?? 0} Restaurants</p>
        <div className="restaurants__list">
          {
            restaurants?.map((el) => {
              return <RestaurantCard key={el.id} name={el.name}imageUrl={el.image} price={el.price} tags={el.tags} />
            })
          }
        </div>
      </div>
    </div>)
}
export default RestaurantList;