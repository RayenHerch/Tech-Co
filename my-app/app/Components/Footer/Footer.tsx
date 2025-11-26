import Image from 'next/image';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="footer-section bg-cover bg-center bg-red-300/30">
      <div className="container mx-auto px-4 py-8 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="col-span-1 lg:col-span-1">
            <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--prim-color)' }}>Tech&co.</h3>
            <div className="flex items-center mb-2">
              <span className="text-xl mr-2" style={{ color: 'var(--prim-color)' }}>📍</span>
              <p>1792 Willow Creek Drive</p>
            </div>
            <div className="flex items-center mb-2">
              <span className="text-xl mr-2" style={{ color: 'var(--prim-color)' }}>📞</span>
              <p>(860) 555-0199</p>
            </div>
            <div className="flex items-center">
              <span className="text-xl mr-2" style={{ color: 'var(--prim-color)' }}>✉️</span>
              <p>tech&co@gmail.com</p>
            </div>
          </div>

          <div className="col-span-1 lg:col-span-1">
            <h4 className="text-xl font-semibold mb-4">Information</h4>
            <ul>
              <li className="mb-2"><Link href="/" className="text-gray-700 hover:text-gray-900">Delivery</Link></li>
              <li className="mb-2"><Link href="/" className="text-gray-700 hover:text-gray-900">About Us</Link></li>
              <li className="mb-2"><Link href="/" className="text-gray-700 hover:text-gray-900">Secure Payment</Link></li>
              <li className="mb-2"><Link href="/" className="text-gray-700 hover:text-gray-900">Contact Us</Link></li>
              <li className="mb-2"><Link href="/" className="text-gray-700 hover:text-gray-900">Sitemap</Link></li>
              <li className="mb-2"><Link href="/" className="text-gray-700 hover:text-gray-900">Stores</Link></li>
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-1">
            <h4 className="text-xl font-semibold mb-4">CUSTOM LINKS</h4>
            <ul>
              <li className="mb-2"><Link href="/"  className="text-gray-700 hover:text-gray-900">Legal Notice</Link></li>
              <li className="mb-2"><Link href="/"  className="text-gray-700 hover:text-gray-900">Prices Drop</Link></li>
              <li className="mb-2"><Link href="/"  className="text-gray-700 hover:text-gray-900">New Products</Link></li>
              <li className="mb-2"><Link href="/"  className="text-gray-700 hover:text-gray-900">Best Sales</Link></li>
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-1">
            <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
            <ul>
              <li className="mb-2"><Link href="/"  className="text-gray-700 hover:text-gray-900">Return Policy</Link></li>
              <li className="mb-2"><Link href="/"  className="text-gray-700 hover:text-gray-900">Terms Of Use</Link></li>
              <li className="mb-2"><Link href="/"  className="text-gray-700 hover:text-gray-900">Security</Link></li>
              <li className="mb-2"><Link href="/"  className="text-gray-700 hover:text-gray-900">About us</Link></li>
              <li className="mb-2"><Link href="/"  className="text-gray-700 hover:text-gray-900">Store Pickup</Link></li>
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-1">
            <h4 className="text-xl font-semibold mb-4">Company</h4>
            <ul>
              <li className="mb-2"><Link href="/"  className="text-gray-700 hover:text-gray-900">About Us</Link></li>
              <li className="mb-2"><Link href="/"  className="text-gray-700 hover:text-gray-900">Careers</Link></li>
              <li className="mb-2"><Link href="/"  className="text-gray-700 hover:text-gray-900">Affiliates</Link></li>
              <li className="mb-2"><Link href="/"  className="text-gray-700 hover:text-gray-900">Blog</Link></li>
              <li className="mb-2"><Link href="/"  className="text-gray-700 hover:text-gray-900">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-300 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-gray-700 mb-4 md:mb-0">©2025. All Rights Reserved By <span className="font-bold">RayenHerch</span></p>
          <div className="relative w-[200px] h-[30px]">
            <Image src="/payment.png" alt="Payment Methods" layout="fill" objectFit="contain" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;