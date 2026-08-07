import { Button } from "@/components/ui/button"

import bgimg from "../assets/hero/bg1.png"
import bigCardImg1 from "../assets/bigcardimg/img1.png"
import bigCardImg2 from "../assets/bigcardimg/img2.png"
import bigCardImg3 from "../assets/bigcardimg/img3.png"

import { products } from "@/data"
import ProductCard from "@/components/ui/ProductCard"


export default function Home(){

    return (
        <>
            <section style={{backgroundImage: `url(${bgimg})`}} className="py-35 relative bg-contain flex justify-end px-23 bg-center">
                <div className="flex flex-col gap-5 relative right-0 bg-[#FFF3E3] w-150 px-5 py-10 items-start rounded-lg">
                    <p className="font-semibold">New Arrival</p>
                    <h1 className="text-[#B88E2F] text-6xl font-bold">Discover Our <br /> New Collection</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.</p>
                    <Button className="bg-[#B88E2F] hover:bg-[#9c771f] py-8 px-15">BUY NOW</Button>
                </div>
            </section>
            <section className="flex flex-col max-w-330 m-auto py-15 gap-10">
                <div className="flex flex-col items-center text-center gap-1">
                    <h2 className="text-4xl font-bold">Browse The Range</h2>
                    <p className="text-lg">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                </div>
                <div className="flex gap-5 items-start justify-between">
                    <div className="flex flex-col w-1/3 items-center gap-3">
                        <img className="w-full" src={bigCardImg1} alt="" />
                        <p className="text-2xl font-semibold">Dining</p>
                    </div>
                    <div className="flex flex-col w-1/3 items-center gap-3">
                        <img className="w-full" src={bigCardImg2} alt="" />
                        <p className="text-2xl font-semibold">Living</p>
                    </div>
                    <div className="flex flex-col w-1/3 items-center gap-3">
                        <img className="w-full" src={bigCardImg3} alt="" />
                        <p className="text-2xl font-semibold">Bedroom</p>
                    </div>
                </div>
            </section>
            <section className="flex flex-col gap-10 items-center py-10 max-w-330 m-auto">
                <h2 className="text-4xl font-bold">Our Products</h2>
                <div className="flex flex-wrap gap-8 justify-between">
                    {
                        products.map(product => (
                            <ProductCard item={product}/>
                        ))
                    }
                </div>
                <button className="border border-[#B88E2F] py-3 px-15 text-[#B88E2F] text-lg font-bold">Show More</button>
            </section>
        </>
    )
}