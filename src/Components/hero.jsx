import heroImage from '../assets/hero.jpg'
function Hero() {
    return (
        <>
            <section className="relative h-[80vh] min-h-[560px] md:h-screen">
                <img src={heroImage} alt="Movie" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 z-10 bg-black/60" />
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-5 px-5 text-center sm:px-8">
                    <h1 className="w-full max-w-3xl text-3xl font-bold text-white sm:text-4xl md:text-6xl">
                        Unlimited movies, TV shows, and more
                    </h1>
                    <h3 className="text-lg font-bold text-white sm:text-xl md:text-2xl">
                        Starts at ₦2,500. Cancel anytime.
                    </h3>
                    <p className="text-sm text-white sm:text-base">
                        Ready to watch? Enter your email to create or restart your membership.
                    </p>
                    <div className="flex w-full max-w-xl flex-col items-stretch justify-center gap-3 sm:flex-row">
                        <input
                            type="email"
                            placeholder="Email address"
                            className="w-full rounded-md border border-gray-400 bg-black/40 p-4 text-white sm:flex-1"
                        />
                        <button className="rounded-md bg-red-700 px-5 py-4 text-xl text-white hover:bg-red-800">
                            Get Started ↗
                        </button>
                    </div>
                </div>
            </section>
        </>
    )
}
export default Hero