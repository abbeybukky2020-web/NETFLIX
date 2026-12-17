import profileImage from '../assets/netflix.svg'
function Navbar() {
  return (
    <>
    <nav className="flex items-center justify-between px-[50px] py-5 bg-[#232323] text-white h-[100px]">

     <img src={profileImage} alt="profile" className='w-[200px] h-[200px]'/>

      <ul className="flex gap-[25px] list-none hidden md:flex">
        <li className="cursor-pointer text-[14px] hover:text-[#b3b3b3]">Home</li>
        <li className="cursor-pointer text-[14px] hover:text-[#b3b3b3]">TV Shows</li>
        <li className="cursor-pointer text-[14px] hover:text-[#b3b3b3]">Movies</li>
        <li className="cursor-pointer text-[14px] hover:text-[#b3b3b3]">New & Popular</li>
        <li className="cursor-pointer text-[14px] hover:text-[#b3b3b3]">My List</li>
      </ul>
    </nav>
    </>
  )
}

export default Navbar;