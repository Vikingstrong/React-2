import ProductCard from "../components/ui/ProductCard"
import { useProduct } from "../store/products"

import heroImg from "../assets/pages/hero1.png"
import catg1img from "../assets/pages/category1.png"
import catg2img from "../assets/pages/category2.png"
import catg3img from "../assets/pages/category3.png"

export default function Home() {
  const {data} = useProduct()

  return (
    <>
      <div className="max-w-300 m-auto py-15">
        <img className="rounded-2xl" src={heroImg} alt="" />
      </div>
      <div className="flex flex-col gap-5 max-w-300 m-auto py-10">
        <h2 className="text-5xl font-bold">Products</h2>
        <div className="flex gap-5 justify-between">
          {
            data.slice(1,6).map(item => (
              <ProductCard item={item}/>
            ))
          }
        </div>
      </div>
      <section className="flex flex-col gap-20 max-w-300 m-auto py-10">
        <div className="flex gap-5">
          <img className="mr-5" src={catg1img} alt="" />
          {
            data.slice(1,5).map(item => (
              <ProductCard item={item}/>
            ))
          }
        </div>
        <div className="flex gap-5">
          <img className="mr-5" src={catg2img} alt="" />
          {
            data.slice(5,9).map(item => (
              <ProductCard item={item}/>
            ))
          }
        </div>
        <div className="flex gap-5">
          <img className="mr-5" src={catg3img} alt="" />
          {
            data.slice(9,13).map(item => (
              <ProductCard item={item}/>
            ))
          }
        </div>
      </section>
    </>
  )
}

