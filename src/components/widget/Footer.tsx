

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 px-4 mt-25">
      <div className="max-w-300 m-auto flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-semibold text-white">
              Sign Up To Our Newsletter.
            </h2>
            <p className="text-gray-400 text-sm mt-1">
              Be the first to hear about the latest offers.
            </p>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center gap-2 w-full md:w-auto"
          >
            <input
              type="email"
              placeholder="Your Email"
              className="bg-black text-white border border-white rounded-md px-4 py-2.5 text-sm outline-none focus:border-blue-500 w-full md:w-72"
            />
            <button
              type="submit"
              className="bg-[#0056FF] hover:bg-blue-600 text-white font-medium px-6 py-2.5 rounded-full text-sm transition-colors cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 text-xs text-gray-300">
          <div className="flex flex-col gap-2.5">
            <h3 className="text-gray-500 font-bold mb-1">Information</h3>
            <p className="hover:text-white transition-colors cursor-pointer">About Us</p>
            <p className="hover:text-white transition-colors cursor-pointer">About Zip</p>
            <p className="hover:text-white transition-colors cursor-pointer">Privacy Policy</p>
            <p className="hover:text-white transition-colors cursor-pointer">Search</p>
            <p className="hover:text-white transition-colors cursor-pointer">Terms</p>
            <p className="hover:text-white transition-colors cursor-pointer">Orders and Returns</p>
            <p className="hover:text-white transition-colors cursor-pointer">Contact Us</p>
            <p className="hover:text-white transition-colors cursor-pointer">Advanced Search</p>
            <p className="hover:text-white transition-colors cursor-pointer">Newsletter Subscription</p>
          </div>

          <div className="flex flex-col gap-2.5">
            <h3 className="text-gray-500 font-bold mb-1">PC Parts</h3>
            <p className="hover:text-white transition-colors cursor-pointer">CPUS</p>
            <p className="hover:text-white transition-colors cursor-pointer">Add On Cards</p>
            <p className="hover:text-white transition-colors cursor-pointer">Hard Drives (Internal)</p>
            <p className="hover:text-white transition-colors cursor-pointer">Graphic Cards</p>
            <p className="hover:text-white transition-colors cursor-pointer">Keyboards / Mice</p>
            <p className="hover:text-white transition-colors cursor-pointer">Cases / Power Supplies / Cooling</p>
            <p className="hover:text-white transition-colors cursor-pointer">RAM (Memory)</p>
            <p className="hover:text-white transition-colors cursor-pointer">Software</p>
            <p className="hover:text-white transition-colors cursor-pointer">Speakers / Headsets</p>
            <p className="hover:text-white transition-colors cursor-pointer">Motherboards</p>
          </div>

          <div className="flex flex-col gap-2.5">
            <h3 className="text-gray-500 font-bold mb-1">Desktop PCs</h3>
            <p className="hover:text-white transition-colors cursor-pointer">Custom PCs</p>
            <p className="hover:text-white transition-colors cursor-pointer">Servers</p>
            <p className="hover:text-white transition-colors cursor-pointer">MSI All-In-One PCs</p>
            <p className="hover:text-white transition-colors cursor-pointer">HP/Compaq PCs</p>
            <p className="hover:text-white transition-colors cursor-pointer">ASUS PCs</p>
            <p className="hover:text-white transition-colors cursor-pointer">Tecs PCs</p>
          </div>

          <div className="flex flex-col gap-2.5">
            <h3 className="text-gray-500 font-bold mb-1">Laptops</h3>
            <p className="hover:text-white transition-colors cursor-pointer">Evryday Use Notebooks</p>
            <p className="hover:text-white transition-colors cursor-pointer">MSI Workstation Series</p>
            <p className="hover:text-white transition-colors cursor-pointer">MSI Prestige Series</p>
            <p className="hover:text-white transition-colors cursor-pointer">Tablets and Pads</p>
            <p className="hover:text-white transition-colors cursor-pointer">Netbooks</p>
            <p className="hover:text-white transition-colors cursor-pointer">Infinity Gaming Notebooks</p>
          </div>

          <div className="flex flex-col gap-2.5">
            <h3 className="text-gray-500 font-bold mb-1">Address</h3>
            <p>Address: 1234 Street Adress City Address, 1234</p>
            <p>
              Phones:{" "}
              <span className="text-[#0056FF] hover:underline cursor-pointer">
                (00) 1234 5678
              </span>
            </p>
            <p>
              We are open: Monday-Thursday: 9:00 AM - 5:30 PM
            </p>
            <p>Friday: 9:00 AM - 6:00 PM</p>
            <p>Saturday: 11:00 AM - 5:00 PM</p>
            <p>
              E-mail:{" "}
              <span className="text-[#0056FF] hover:underline cursor-pointer">
                shop@email.com
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}