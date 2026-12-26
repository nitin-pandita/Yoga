import { useRef, useState } from "react";
import Logo from "../images/logo.png";
import "@fortawesome/fontawesome-free/css/all.css";
const Nav = () => {
    const [open, setOpen] = useState(false);
    const toggle = useRef(null);

    function closeOnEscape(event) {
        if (open && event.key === "Escape") {
            setOpen(false);
            toggle.current.focus();
        }
    }

    return (
        <nav
            className="flex flex-wrap items-center justify-between gap-4 bg-[#F4F9FC] px-5 py-4 xl:flex-nowrap"
            onKeyDown={closeOnEscape}
        >
            <a href="#" className="max-w-[50%]">
                <img src={Logo} alt="logo" />
            </a>
            <button
                type="button"
                className="rounded border border-blue-500 px-4 py-3 text-blue-600 xl:hidden"
                ref={toggle}
                aria-expanded={open}
                aria-controls="navigation"
                onClick={() => setOpen(!open)}
            >
                Menu
            </button>
            <ul
                id="navigation"
                className={`${open ? "flex" : "hidden"} w-full flex-col items-center justify-center gap-2 text-center xl:flex xl:w-auto xl:flex-row`}
            >
                <li className="hover:bg-[#2563EB] hover:text-white p-3 rounded-lg">
                    <a href="" className="text-xl">
                        Courses and Programs
                    </a>
                </li>
                <li className="hover:bg-[#2563EB] hover:text-white p-3 rounded-lg">
                    <a href="" className="text-xl">
                        Price
                    </a>
                </li>
                <li className="hover:bg-[#2563EB] hover:text-white p-3 rounded-lg">
                    <a href="" className="text-xl">
                        Teachers
                    </a>
                </li>
                <li className="hover:bg-[#2563EB] hover:text-white p-3 rounded-lg">
                    <a href="" className="text-xl">
                        Reviews
                    </a>
                </li>
                <li className="hover:bg-[#2563EB] hover:text-white p-3 rounded-lg">
                    <a href="" className="text-xl">
                        Contact
                    </a>
                </li>
                <li className="icons flex py-3">
                    <a
                        href=""
                        className="rounded-full border-2 p-3 transition-all hover:ease-in duration-500
    text-gray-400 hover:bg-pink-500 hover:text-white mx-2 w-10 h-10 flex items-center justify-center"
                    >
                        <i className="fab fa-twitter"></i>
                    </a>
                    <a
                        href=""
                        className="rounded-full border-2 p-3 transition-all hover:ease-in duration-500
    text-gray-400 hover:bg-pink-500 hover:text-white mx-2 w-10 h-10 flex items-center justify-center"
                    >
                        <i className="fab fa-facebook"></i>
                    </a>
                    <a
                        href=""
                        className="rounded-full border-2 p-3 transition-all hover:ease-in duration-500
    text-gray-400 hover:bg-pink-500 hover:text-white mx-2 w-10 h-10 flex items-center justify-center"
                    >
                        <i className="fab fa-instagram"></i>
                    </a>
                </li>
                <li>
                    <button className="p-3 border-2 border-blue-500 text-blue-600 hover:bg-blue-500 transition hover:text-white duration-500">
                        Get started now <i className="fa-solid fa-arrow-right"></i>
                    </button>
                </li>
            </ul>
        </nav>
    );
};

export default Nav;
