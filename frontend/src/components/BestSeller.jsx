/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useContext } from 'react'
import { ShopContext } from '../context/ShopContext';
import ProductItem from './ProductItem';
import Title from './Title';

const BestSeller = () => {

    const { products } = useContext(ShopContext);

    const [bestSeller, setBestSeller] = useState([]);

    useEffect(() => {
        const bestProducts = (products || []).filter(item => item.bestseller);
        setBestSeller(bestProducts.slice(0, 5));
    }, [products]);
    return (
        <div className='my-10'>
            <div className="text-center text-3xl pu-8">
                <Title text1={'BEST'} text2={'SELLERS'} />
                <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam in soluta optio, eligendi eaque numquam dolore, quo officiis est, ut esse! Dicta, aliquid voluptatem repudiandae magnam facere totam ab itaque!
                </p>
            </div>
            {/* Rendering Products */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
                {bestSeller.map((item, index) => (
                    <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price} />
                ))}
            </div>
        </div>
    )
}

export default BestSeller