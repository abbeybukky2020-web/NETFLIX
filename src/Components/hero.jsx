import heroImage from '../assets/hero.jpg'
function Hero(){
    return(
        <>
    <section className='h-screen relative'>
    <img src={heroImage} alt="Movie" className='w-full h-full object-cover '/>
    <div className='absolute inset-0 bg-black/60 z-20'>
    <div className='flex justify-center items-center flex-col text-center p-[80px] gap-[20px] m-[50px]'>
        <h1 className='text-[white] text-6xl font-bold w-[50%]'>Unlimited movies, TV shows, and more</h1>
        <h3 className='text-[white] text-2xl font-bold'>Starts at ₦2,500. Cancel anytime.</h3>
        <p className='text-[white]'>Ready to watch? Enter your email to create or restart your membership.</p>
        <div className='flex gap-[7px] w-full items-center justify-center'>
            <input type="email" placeholder='Email address' className='p-[20px] rounded-[7px] w-[30%] bg-transparent text-white'/>
            <button className='p-[17px] bg-red-700 text-3xl rounded-[7px] text-white hover:text[bg-red-800] cursor-pointer'>Get Started↗</button>
        </div>
    </div>
    </div>
 </section>
        </>
    )
}
export default Hero