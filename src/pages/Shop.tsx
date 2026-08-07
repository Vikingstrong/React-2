import ProductCard from "@/components/ui/ProductCard"
import { products } from "@/data"
import bgimg from "../assets/hero/bg2.png"

export default function Shop(){

    return (
        <>
        <section style={{backgroundImage: `url(${bgimg})`}} className="py-30 items-center justify-center flex flex-col gap-5 bg-cover bg-center bg-no-repeat">
            <h2 className="text-6xl font-semibold">Shop</h2>
            <p className="text-xl">Home ➜ Shop</p>
        </section>
        <section className="flex flex-wrap justify-between max-w-330 m-auto gap-8 py-20">
            {
                products.map(item => (
                    <ProductCard item={item}/>
                ))
            }
            {
                products.map(item => (
                    <ProductCard item={item}/>
                ))
            }
        </section>

        </>
    )
}