import React from 'react'
import Cards from './cards'
import list from '../../public/list.json'
import {Link} from 'react-router-dom'

function Course() {
    return (
        <>
            <div className='max-w-screen-2xl container mx-auto md:px-20 px-4'>
                <div className='mt-28 items-center justify-center text-center'>
                    <h1 className='text-2-xl  md:text-4xl'>
                        We're delighted to have you <span className='text-pink-500'>here!  :)</span>
                    </h1>
                    <p className='mt-12'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum quod accusamus odit dolores quam
                        alias a labore,
                        sit consequatur consectetur delectus, sint magnam iure esse possimus eveniet? Velit odio, dolore magni
                        voluptatem atque officia molestias nam veniam dolor explicabo eius est, architecto id pariatur veritatis ipsa,
                        fuga quae quod ratione.
                    </p>
                    {/* Link used to go back to the home page after clicking the back button */}
                    <Link to="/">
                    <button className='mt-6 bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300'>
                        Back
                    </button>
                    </Link>
                </div>
                {/* to render data(courses) on course page */}
                <div className='mt-12 grid grid-cols-1 md:grid-cols-3'>
                    {
                        list.map((item) =>(
                            //item key and item pass kr dainagy
                            <Cards key={item.id} item={item}/>

                        ))
                    }
                </div>
            </div>
        </>
    )
}

export default Course