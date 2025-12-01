import React, { useState } from 'react'
import { assets } from '../assets/assets'
import axios from 'axios';
import { backendUrl } from '../config/backend';
import { toast } from 'react-toastify';


const Add = ({ token }) => {

    const [image1, setImage1] = useState(false);
    const [image2, setImage2] = useState(false);
    const [image3, setImage3] = useState(false);
    const [image4, setImage4] = useState(false);

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("Men");
    const [subCategory, setSubCategory] = useState("Topwear");
    const [bestseller, setBestseller] = useState(false);
    const [sizes, setSizes] = useState([]);

    const toggleSize = (size) => {
        setSizes(prev =>
            prev.includes(size)
                ? prev.filter(item => item !== size)
                : [...prev, size]
        );
    };

    const onSubmitHandler = async (e) => {
        e.preventDefault();

        try {
            const formData = new FormData();
            formData.append("name", name);
            formData.append("description", description);
            formData.append("price", price);
            formData.append("category", category);
            formData.append("subCategory", subCategory);
            formData.append("bestseller", bestseller);
            formData.append("sizes", JSON.stringify(sizes));

            if (image1) formData.append("image1", image1);
            if (image2) formData.append("image2", image2);
            if (image3) formData.append("image3", image3);
            if (image4) formData.append("image4", image4);

            const response = await axios.post(backendUrl + "/api/product/add", formData, {
                headers: { token }
            });

            if (response.data.success) {
                toast.success(response.data.message);
                setName('');
                setDescription('');
                setImage1(false);
                setImage2(false);
                setImage3(false);
                setImage4(false);
                setPrice('');
                setBestseller(false);
            } else {
                toast.error(response.data.message);
            }

        } catch (error) {
            console.error(error);
            toast.error(error.message);
        }
    };

    return (
        <div className="bg-[#f7faf7] w-full h-full p-6 rounded-lg text-[15px]">

            <form onSubmit={onSubmitHandler} className="flex flex-col w-full items-start gap-6 pt-4">

                {/* Upload Images */}
                <div className="w-full">
                    <p className='mb-2 font-medium'>Upload Image</p>
                    <div className="flex gap-3">
                        {[image1, image2, image3, image4].map((img, i) => (
                            <label key={i} htmlFor={`image${i + 1}`} className="cursor-pointer">
                                <img
                                    className='w-24 h-24 object-cover border border-gray-300 rounded-md bg-white p-3 shadow-sm'
                                    src={!img ? assets.upload_area : URL.createObjectURL(img)}
                                    alt=""
                                />
                                <input
                                    onChange={(e) => {
                                        const setter = [setImage1, setImage2, setImage3, setImage4][i];
                                        setter(e.target.files[0]);
                                    }}
                                    type="file"
                                    id={`image${i + 1}`}
                                    hidden
                                />
                            </label>
                        ))}
                    </div>
                </div>

                {/* Product Name */}
                <div className="w-full">
                    <p className='mb-2 font-medium'>Product name</p>
                    <input
                        onChange={e => setName(e.target.value)}
                        value={name}
                        className='w-full max-w-[500px] px-3 py-2 border border-gray-300 rounded bg-white shadow-sm'
                        type="text"
                        placeholder='Type here'
                        required
                    />
                </div>

                {/* Product Description */}
                <div className="w-full">
                    <p className='mb-2 font-medium'>Product description</p>
                    <textarea
                        onChange={e => setDescription(e.target.value)}
                        value={description}
                        className='w-full max-w-[500px] px-3 py-2 border border-gray-300 rounded bg-white shadow-sm'
                        placeholder='Write content here'
                        required
                    />
                </div>

                {/* Selects */}
                <div className="flex flex-col sm:flex-row gap-8 w-full">

                    <div className="">
                        <p className='mb-2 font-medium'>Product Category</p>
                        <select
                            onChange={e => setCategory(e.target.value)}
                            className="border border-gray-300 bg-white px-3 py-2 rounded shadow-sm"
                        >
                            <option value="Men">Men</option>
                            <option value="Women">Women</option>
                            <option value="Kids">Kids</option>
                        </select>
                    </div>

                    <div className="">
                        <p className='mb-2 font-medium'>Sub category</p>
                        <select
                            onChange={e => setSubCategory(e.target.value)}
                            className="border border-gray-300 bg-white px-3 py-2 rounded shadow-sm"
                        >
                            <option value="Topwear">Topwear</option>
                            <option value="Bottomwear">Bottomwear</option>
                            <option value="Winterwear">Winterwear</option>
                        </select>
                    </div>

                    <div className="">
                        <p className='mb-2 font-medium'>Product Price</p>
                        <input
                            onChange={e => setPrice(e.target.value)}
                            value={price}
                            className='w-[120px] px-3 py-2 border border-gray-300 rounded bg-white shadow-sm'
                            type="number"
                            placeholder='25'
                        />
                    </div>

                </div>

                {/* Sizes */}
                <div>
                    <p className='mb-2 font-medium'>Product Sizes</p>
                    <div className="flex gap-4">
                        {["S", "M", "L", "XL", "XXL"].map(size => (
                            <div key={size} onClick={() => toggleSize(size)}>
                                <p className={`${sizes.includes(size)
                                    ? "bg-pink-200"
                                    : "bg-slate-200"
                                    } px-4 py-2 cursor-pointer rounded text-sm`}>
                                    {size}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bestseller */}
                <div className="flex gap-2 mt-2 items-center">
                    <input
                        type="checkbox"
                        id="bestseller"
                        onChange={() => setBestseller(prev => !prev)}
                        checked={bestseller}
                    />
                    <label className='cursor-pointer' htmlFor="bestseller">Add to bestseller</label>
                </div>

                {/* Button */}
                <button type='submit' className=' cursor-pointer w-28 py-3 mt-2 bg-black text-white font-semibold rounded hover:opacity-80 transition'>
                    ADD
                </button>

            </form>
        </div>
    );
}

export default Add;