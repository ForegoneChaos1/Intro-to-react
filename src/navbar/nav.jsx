import { MoonIcon } from "@phosphor-icons/react"
import React from "react"


const Nav = () => {
    return(
         <nav
            className=" h-[70px] p-1 shadow-md fixed top-0 right-0 left-0 flex justify-between items-center px-18 bg-backgroundlight dark:bg-blue-900 dark:text-white">
            <p className="font-extrabold text-xl"><a href="index.html">Where in the world?</a></p>
            <div className="font-bold text-sm flex gap-1 items-center" id="theme-toggle" ><MoonIcon size={14} />Dark Mode</div>
        </nav>
    )
}

export default Nav