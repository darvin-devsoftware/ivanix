import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from "./../components/NewsletterBox"

const About = () => {
    return (
        <div>
            <div className="text-2xl text-center pt-8 border-t">
                <Title text1={'ABOUT'} text2={'US'} />
            </div>

            <div className="my-10 flex flex-col md:flex-row gap-16">
                <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
                <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Provident minima maxime dolore, eos, dicta magnam dolorum pariatur, aspernatur nulla nam sed asperiores recusandae omnis voluptatem est velit enim impedit iste!</p>
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Cum expedita commodi accusantium doloribus quis fugiat facilis non, consectetur ullam porro esse ex, cumque eos est dolorum! A dolorum voluptatum numquam.</p>
                    <b className='text-gray-800'>Our Mission</b>
                    <p> Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus culpa tenetur optio saepe dolorem facilis architecto exercitationem enim hic error natus nulla, blanditiis molestias soluta libero accusamus! Enim, aut quos.</p>
                </div>
            </div>

            <div className="text-4xl py-4">
                <Title text1={"WHY"} text2={"CHOOSE US"} />
            </div>

            <div className="flex flex-col md:flex-row text-sm mb-20">
                <div className="border border-gray-300  px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
                    <b>Quality Assurance: </b>
                    <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam ducimus deserunt exercitationem ut voluptas impedit voluptates a dolor expedita quaerat asperiores perspiciatis vel, nemo non praesentium laborum explicabo accusamus laboriosam?</p>
                </div>
                <div className="border border-gray-300 px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
                    <b>Convenience: </b>
                    <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam ducimus deserunt exercitationem ut voluptas impedit voluptates a dolor expedita quaerat asperiores perspiciatis vel, nemo non praesentium laborum explicabo accusamus laboriosam?</p>
                </div>
                <div className="border border-gray-300 px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
                    <b>Exceptional Customer Service: </b>
                    <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam ducimus deserunt exercitationem ut voluptas impedit voluptates a dolor expedita quaerat asperiores perspiciatis vel, nemo non praesentium laborum explicabo accusamus laboriosam?</p>
                </div>
            </div>

            <NewsletterBox />
        </div>
    )
}

export default About
