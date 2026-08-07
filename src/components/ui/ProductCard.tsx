import type { Product } from "@/data"

export default function ProductCard({item}: {item:Product}){

    return(
        <div className="flex flex-col w-[23%] transition-all overflow-hidden relative group duration-300">
            <img className="w-full h-100 object-cover" src={item.image} alt="" />
            <div className="flex flex-col gap-2 py-3 px-5 bg-[#F4F5F7]">
                <h3 className="text-2xl font-bold">{item.name}</h3>
                <p className="text-[#898989]">{item.category}</p>
                <div className="flex gap-3 items-end">
                    <p className="text-xl font-semibold">RP {item.price}</p>
                    <p className="text-[#B0B0B0] line-through">RP {item.oldPrice}</p>
                </div>
            </div>

            <div className="flex items-center justify-center absolute transition-all -right-80 duration-250 opacity-0 w-full h-full bg-[#313131a9] group-hover:opacity-100 group-hover:right-0">
                <button className="bg-white py-3 px-15 text-[#B88E2F] text-xl font-bold">Add to cart</button>
            </div>
        </div>
    )
}