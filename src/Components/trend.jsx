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
<div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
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