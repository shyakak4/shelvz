import { link } from "fs";

export default function Navbar(){
    const navLinks = ["Features", "Second page", "Customers", "About Us"];
    return(
        <nav className="relative z-50 flex items-center justify-between px-16 py-4 bg-white w-full">
            <div className="flex  items-center gap-2">
                <div className="w-8 h-8 bg-black rounded-full "/>
                <span className="text-2xl font-bold tracking-tighter text-black">Logo</span>
            </div>
            <div className="flex items-center gap-10">
                {navLinks.map((link)=>(
                    <a 
                        key={link} 
                        href="#"
                        className="text-[#1D1D1F] text-[17px] font-medium transition-colors hover:text-gray-500"
                    >
                        {link}
                    </a>
                ))}
                <button className="bg-black text-white px-8 py-3 rounded-xl text-[17px] font-semibold transition-all hover:bg-[#404040] active:scale-95">
                    Reach Out
                </button>
            </div>
        </nav>
    );
}
