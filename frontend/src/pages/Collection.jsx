import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/shopContext';
import { assets } from '../assets/assets';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';
const Collection = () => {


    const { products, search, showSearch } = useContext(ShopContext);
    const [showFilters, setShowFilters] = useState(false);
    const [filterProducts, setFilterProducts] = useState([]);
    useEffect(() => {
        setFilterProducts(products);
    }, [products]);
    const [category, setCategory] = useState([]);
    const [subCategory, setSubcategory] = useState([]);
    const [sortType, setSortType] = useState('relavent');


    const toggleCategory = (e) => {
        const { value } = e.target;
        if (category.includes(value)) {
            setCategory(prev => prev.filter((item) => item !== value));
        } else {
            setCategory(prev => [...prev, value]);
        }
    };
    const toggleSubcategory = (e) => {
        const { value } = e.target;
        if (subCategory.includes(value)) {
            setSubcategory(prev => prev.filter((item) => item !== value));
        } else {
            setSubcategory(prev => [...prev, value]);
        }
    }

    const applyFilters = () => {
        let prodcutsCopy = products.slice();

        if (showSearch && search) {
            prodcutsCopy = prodcutsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
        }

        if (category.length > 0) {
            prodcutsCopy = prodcutsCopy.filter((item) => category.includes(item.category));
        }
        if (subCategory.length > 0) {
            prodcutsCopy = prodcutsCopy.filter((item) => subCategory.includes(item.subCategory));
        }

        setFilterProducts(prodcutsCopy);
    };


    // Sort By Function
    const sortProducts = (sortType) => {
        let fpCopy = filterProducts.slice();

        switch (sortType) {
            case 'low-high':
                setFilterProducts(fpCopy.sort((a, b) => a.price - b.price));

                break;
            case 'high-low':
                setFilterProducts(fpCopy.sort((a, b) => b.price - a.price));
                break;
            default:
                applyFilters();
                break;
        }
    }

    useEffect(() => {
        setFilterProducts(products);
    }, [products]);

    useEffect(() => {
        applyFilters();
    }, [category, subCategory, search, showSearch]);

    useEffect(() => {
        sortProducts(sortType);
    }, [sortType]);

    return (
        <div className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t">
            {/* Filter Options*/}
            <div className="min-w-60">
                <p onClick={() => setShowFilters(!showFilters)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>FILTERS
                    <img className={`h-3 sm:hidden ${showFilters ? 'rotate-90' : ''}`} src={assets.dropdown_icon} alt="" />
                </p>
                {/* Category Filter*/}
                <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilters ? '' : 'hidden'} sm:block`}>
                    <p className='font-medium text-sm mb-3'>CATEGORIES</p>
                    <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
                        <p className='flex gap-2'>
                            <input className='w-3' type="checkbox" value={'Men'} onChange={toggleCategory} /> Men
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type="checkbox" value={'Women'} onChange={toggleCategory} /> Women
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type="checkbox" value={'Kids'} onChange={toggleCategory} /> Kids
                        </p>
                    </div>
                </div>
                {/* Subcategory Filter */}
                <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilters ? '' : 'hidden'} sm:block`}>
                    <p className='font-medium text-sm mb-3'>Type</p>
                    <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
                        <p className='flex gap-2'>
                            <input className='w-3' type="checkbox" value={'Topwear'} onChange={toggleSubcategory} /> Topwear
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type="checkbox" value={'Bottomwear'} onChange={toggleSubcategory} /> Bottomwear
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type="checkbox" value={'Winterwear'} onChange={toggleSubcategory} /> Winterwear
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Side */}
            <div className="flex-1">
                <div className="flex justify-between text-base sm:text-2xl mb-4">
                    <Title text1={'ALL'} text2={'COLLECTIONS'} />
                    {/* Procduct Sort */}
                    <select onChange={(e) => setSortType(e.target.value)} className='border-2 border-gray-300 text-sm px-2' >
                        <option value="relavent">Sort by: Relavent</option>
                        <option value="low-high">Sort by: Low to High</option>
                        <option value="high-low">Sort by: High to Low</option>
                    </select>
                </div>
                {/* Map Products */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
                    {filterProducts.map((item, index) => (
                        <ProductItem key={index} name={item.name} id={item._id} price={item.price} image={item.image} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Collection
