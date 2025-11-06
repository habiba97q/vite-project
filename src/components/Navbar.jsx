import React from "react"
import logo from "../assets/logo.png"
import Button from "./Button"


const Navbar = () => {
    return (
        <>
        <nav className="bg-[#1C1E53] py-4">
           <div className="container">
     
        <div className="flex justify-between items-center">
            <div>
                <img src={logo}alt="" />
            </div>
            <ul className="flex gap-8 text-white">
                <li>Home</li>
                <li>About us</li>
                <li>Features</li>
                <li>Pricing</li>
                <li>FAQ</li>
                <li>Blog</li>

            </ul>
        <Button className="  text-white" title=""> Contact Us</Button>
        </div>        
</div>
</nav>
         </>
    )
}
export default Navbar
