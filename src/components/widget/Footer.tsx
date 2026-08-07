import { Input } from "../ui/input";


export default function Footer(){

    return(
        <footer className="max-w-330 m-auto flex items-start justify-between gap-10 py-25">
            <div className="flex flex-col gap-15">
                <h2 className="text-3xl font-bold">Funiro.</h2>
                <p className="text-[#9F9F9F]">400 University Drive Suite 200 Coral Gables, <br /> FL 33134 USA</p>
            </div>
            <div className="flex flex-col gap-15">
                <p className="text-[#949494]">Links</p>
                <p className="font-semibold">Home</p>
                <p className="font-semibold">Shop</p>
                <p className="font-semibold">About</p>
                <p className="font-semibold">Contact</p>
            </div>
            <div className="flex flex-col gap-15">
                <p className="text-[#949494]">Help</p>
                <p className="font-semibold">Payment Options</p>
                <p className="font-semibold">Returns</p>
                <p className="font-semibold">Privacy Policies</p>
            </div>
            <div className="flex flex-col gap-15">
                <p className="text-[#949494]">Newsletter</p>
                <Input type="email" placeholder="Enter Your Email Address"/>
            </div>
        </footer>
    )
}