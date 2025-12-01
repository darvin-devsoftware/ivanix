import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import ProductItem from './ProductItem';

const LatestCollection = () => {

    // eslint-disable-next-line no-unused-vars
    const { products } = useContext(ShopContext);
    const [LastestProducts, setLastestProducts] = React.useState([]);


    React.useEffect(() => {
        const latest = products.slice(0, 10);
        setLastestProducts(latest);
    }, [products]);



    return (
        <div className='my-10'>
            <div className='text-center py-8 text-3xl'>
                <Title text1={'LASTEST'} text2={'COLLECTIONS'} />
                <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam in soluta optio, eligendi eaque numquam dolore, quo officiis est, ut esse! Dicta, aliquid voluptatem repudiandae magnam facere totam ab itaque!
                </p>
            </div>
            {/* Rendering Products */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
                {LastestProducts.map((item, index) => (
                    <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price} />
                ))}
            </div>

        </div>
    )
}

export default LatestCollection