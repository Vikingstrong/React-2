import {useProduct, type Product} from "../../store/products"

import stars from "../../assets/pages/stars.png"
import { Button } from "@mui/material"

interface IProductCart{
    item:Product
}


export default function ProductCard({item}:IProductCart) {
    const {deleteProduct} = useProduct();
    

  return (
    <div className="flex relative group transition-all flex-col gap-3 w-[23%] overflow-hidden shadow-[0_0_5px_lightgray] py-2 px-3 rounded-xl justify-between">
        <p className={`font-semibold ${item.inStock ? "text-[#78A962]" : "text-[#C94D3F]"}`}>{item.inStock ? "In Stock" : "check availability" }</p>
        <img className="w-full h-60 object-cover rounded-xl" src={item.imageUrl} alt="" />
        <img className="w-25" src={stars} alt="" />
        <h2 className="text-xl">{item.name}</h2>
        <div className="flex flex-col gap-1 text-2xl font-semibold">
            <p className="text-[#666666] line-through">${item.originalPrice}</p>
            <p>${item.price}</p>
        </div>
        <div className="flex duration-300 group-hover:opacity-100 group-hover:-translate-y-15 -bottom-10 transition gap-5 items-center justify-center w-full absolute opacity-0">
            <Button variant="contained" color="warning">Info</Button>
            <Button onClick={() => deleteProduct(item.id)} variant="contained" color="error">Delete</Button>
        </div>
    </div>
  )
}
