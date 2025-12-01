import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
    return (
        <div>
            <div className="flex flex-col sm:grid sm:grid-cols-[3fr_1fr_1fr] gap-14 mt-40 mb-10 text-sm">
                <div>
                    <img src={assets.logo} className="mb-5 w-32" alt="" />
                    <p className="w-full md:w-2/3 text-gray-600">
                        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quae est hic provident aspernatur impedit adipisci, dolore quis quaerat eos eaque velit id corporis incidunt, odio tempora, iusto voluptatibus illo iure!
                    </p>
                </div>
                <div>
                    <p className="text-xl font-medium mb-5">COMPANY</p>
                    <ul className="flex flex-col gap-3 text-gray-600">
                        <li>Home</li>
                        <li>About Us</li>
                        <li>Delivery</li>
                        <li>Privacy Policy</li>
                    </ul>
                </div>
                <div>
                    <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
                    <ul className="flex flex-col gap-3 text-gray-600">
                        <li>+1-212-456-7890</li>
                        <li>contact@ivanix.com</li>
                    </ul>
                </div>
            </div>

            <div>
                <hr />
                <p className="text-center text-gray-600 text-sm mt-5 mb-10">© {new Date().getFullYear()} Ivanix. All rights reserved.</p>
            </div>
        </div>
    )
}

export default Footer