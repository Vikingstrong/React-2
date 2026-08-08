import { useProduct } from "../store/products"


import heroimg from "../assets/pages/hero2.png"
import ProductCard from "../components/ui/ProductCard"
import { useState } from "react"


export default function Shop() {
    
    const {data} = useProduct()

    const [searchInpValue, setSearchInpValue] = useState('');
    const [searchValue, setSearchValue] = useState('');
    const [minPrice, setMinPrice] = useState(0)
    const [maxPrice, setMaxPrice] = useState(10000)
    
    const filteredProducts = data.filter((item) => {
        const matchesSearch = item.name.toLowerCase().includes(searchValue.toLowerCase())
        
        const matchesMinPrice = item.price >= minPrice
        const matchesMaxPrice = item.price <= maxPrice

        return matchesSearch && matchesMinPrice && matchesMaxPrice
    })

    return (
      <>
        <div className="max-w-300 m-auto py-15">
            <img src={heroimg} alt="" />
        </div>
        <section className="flex flex-col gap-10 py-10 max-w-300 m-auto">
            <div className="flex justify-between">
                <form onSubmit={(e) => e.preventDefault()} className="flex border border-gray-300 rounded-2xl">
                    <input value={searchInpValue} onChange={(e) => setSearchInpValue(e.target.value)} className="px-4 outline-none text-lg" type="text" placeholder="search..." />
                    <button onClick={() => setSearchValue(searchInpValue)} className="bg-[#0156FF] cursor-pointer text-lg py-2 px-8 rounded-r-xl text-white">Search</button>
                </form>
                <div className="flex gap-5">
                    <label className="flex gap-3 items-center py-2 px-4 border-3 border-[#CACDD8] rounded-lg">
                        <p>Min Price: </p>
                        <select value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className="outline-none cursor-pointer">
                            <option value={0}>$0</option>
                            <option value={100}>$100</option>
                            <option value={500}>$500</option>
                            <option value={1000}>$1,000</option>
                            <option value={2000}>$2,000</option>
                            <option value={3000}>$3,000</option>
                            <option value={4000}>$4,000</option>
                            <option value={5000}>$5,000</option>
                            <option value={10000}>$10,000</option>
                        </select>
                    </label>
                    <label className="flex gap-3 items-center py-2 px-4 border-3 border-[#CACDD8] rounded-lg">
                        <p>Max Price: </p>
                        <select value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="outline-none cursor-pointer">
                            <option value={10000}>$10,000</option>
                            <option value={5000}>$5,000</option>
                            <option value={4000}>$4,000</option>
                            <option value={3000}>$3,000</option>
                            <option value={2000}>$2,000</option>
                            <option value={1000}>$1,000</option>
                            <option value={500}>$500</option>
                            <option value={100}>$100</option>
                        </select>
                    </label>
                </div>
            </div>
            <div className="flex flex-wrap gap-5">
                {
                    filteredProducts.map(item => (
                        <ProductCard key={item.id} item={item}/>
                    ))  
                }
            </div>
        </section>
      </>
    )
}
