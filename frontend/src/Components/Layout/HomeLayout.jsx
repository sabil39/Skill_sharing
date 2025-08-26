import React from 'react';
import slide2 from "../../../../Images/banner1.jpg"
import slide1 from "../../../../Images/banner2.jpg"
import slide3 from "../../../../Images/banner3.jpg"
const HomeLayout = () => {
    return (
        <div className='bg-white'>
            <div className="carousel w-full h-1/3">
                <div id="slide1" className="carousel-item relative w-full h-1/3">
                    <img
                        src= "https://i.ibb.co.com/rGfwTHvN/banner2.jpg"
                        className="w-full" />
                    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                        <a href="#slide4" className="btn btn-circle">❮</a>
                        <a href="#slide2" className="btn btn-circle">❯</a>
                    </div>
                </div>
                <div id="slide2" className="carousel-item relative w-full h-1/3">
                    <img
                        src={slide2}
                        className="w-full" />
                    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                        <a href="#slide1" className="btn btn-circle">❮</a>
                        <a href="#slide3" className="btn btn-circle">❯</a>
                    </div>
                </div>
                <div id="slide3" className="carousel-item relative w-full h-1/3">
                    <img
                        src={slide3}
                        className="w-full " />
                    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                        <a href="#slide2" className="btn btn-circle">❮</a>
                        <a href="#slide4" className="btn btn-circle">❯</a>
                    </div>
                </div>
                <div id="slide4" className="carousel-item relative w-full h-1/3">
                    <img
                        src={slide1}
                        className="w-full" />
                    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                        <a href="#slide3" className="btn btn-circle">❮</a>
                        <a href="#slide1" className="btn btn-circle">❯</a>
                    </div>
                </div>
            </div>
            <section className='py-12 grid grid-cols-12 mx-auto'>
                <aside className='col-span-2'>

                </aside>
                <section className='col-span-6'>
                    <h1 className='text-md text-blue-950 col-span-6 text-4xl text-left font-bold '>
                        Welcome To Skill Sharing Platform
                    </h1>
                    <br />
                    <div className="divider divider-neutral w"></div>
                    <p className='text-left text-sm text-gray-700 lg:text-md'>
                    A skill-sharing platform empowers individuals by fostering a collaborative space for learning, teaching, and personal growth. It bridges knowledge gaps, offering opportunities for individuals to enhance their skills and unlock new career paths. By connecting diverse talents, it fuels creativity, innovation, and economic development for all.
                    </p>


                </section>
            </section>


        </div>
    );
};

export default HomeLayout;