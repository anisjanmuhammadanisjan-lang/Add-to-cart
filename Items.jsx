import React, { useContext } from 'react'
import { ShopContext } from './context/ShopContext';

const Items = ({products}) => {
    const {addtocart} = useContext(ShopContext)
  return (
    <div className='items'>
      {products.map((product) => {
        return (
          <div key={product.id}>
            <img src={product.image} alt={product.name} width="200" />
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <h3>${product.price}</h3>
            <button onClick={()=>addtocart(product)}>Add to cart</button>
          </div>
        );
      })}
    </div>
  )
}

export default Items
