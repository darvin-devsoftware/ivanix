import React from 'react'

const NewsletterBox = () => {
    const onSubmitHeandler = (e) => {
        e.preventDefault();
        alert("Subscribed Successfully!");
    }
    return (
        <div className='text-center'>
            <p className='text-2xl font-medium text-gray-800'>Susbribe now & get 20% off</p>
            <p className='text-gray-400 mt-3'>Join our newsletter to stay updated with the latest trends & offers.</p>
            <form onSubmit={onSubmitHeandler} className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3'>
                <input className='w-full sm:flex-1 outline-none' type="email" placeholder='Enter your email' name="" id="" required />
                <button type="submit" className='bg-black text-white text-sx px-10 py-4'>SUBCRIBE</button>
            </form>
        </div>
    )
}

export default NewsletterBox