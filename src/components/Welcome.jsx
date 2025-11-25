import { useRef } from "react"

const Welcome = () => {

    //remove useRef if app fails to render
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);


    return <section id="welcome" className="h-screen flex flex-col justify-center items-center text-center p-4">
        <p className='text-6xl' ref={subtitleRef}>JOSEPH MULWA</p>
        <h1 className="line-1 anim-typewriter" ref={titleRef} >Hello there!!Thanks for visiting AM:</h1>

        <div className="small-screen">
            <p>This portfolio is for desktop and tablet sizes! Click here to view the mobile responsive portfolio <span><a
                href="https://bytecodeninja.github.io/JosephMulwa/" target='_blank'>Mobile Portfolio</a></span></p>
        </div>
    </section>
};

export default Welcome
