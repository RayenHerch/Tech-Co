import Link from "next/link"

const Topnav = () => {
  return (
    <div className="w-full bg-(--prim-color) text-white text-sm hidden lg:block">
      <div className="flex items-center justify-between py-3 px-[80%] lg:px-[12%] flex-col md:flex-row">
        <div className="flex space-x-4 flex-wrap">
            <Link href="#" className="pr-3 border-r-2 border-gray-300 hover:underline">About Us</Link>
            <Link href="#" className="pr-3 border-r-2 border-gray-300 hover:underline">Free Delevery</Link>
            <Link href="#" className="hover:underline">Returns Policy</Link>
        </div>
        <div className="flex space-x-4 flex-wrap">
            <Link href="#" className="pr-3 border-r-2 border-gray-300 hover:underline"> Help center</Link>
            <Link href="#" className="hover:underline"> My Account</Link>
        </div>
      </div>
    </div>
  )
}

export default Topnav
