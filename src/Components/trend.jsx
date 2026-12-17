import jagunImage from '../assets/jagun.webp'
import furyImage from '../assets/fury.webp'
import brandImage from '../assets/brand.webp'
import neverImage from '../assets/never.webp'
import covenantImage from '../assets/covenant.webp'
import auntyImage from '../assets/aunty.webp'
function Trend(){
    return(
        <>
    <section className="bg-black p-[100px]">
    <h1 className="text-white pb-[30px] font-bold text-2xl">Trending Now</h1>
    <div className='flex gap-[20px]'>
  <img src={jagunImage} alt="movie" />
  <img src={furyImage} alt="movie" />
  <img src={brandImage} alt="movie" />
  <img src={neverImage} alt="movie" />
  <img src={covenantImage} alt="movie" />
  <img src={auntyImage} alt="movie" />
    </div>
    </section>
        </>
    )
}
export default Trend