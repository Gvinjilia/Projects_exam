import { Link } from "react-router";

import mainImage from "../images/restaurant-main-image.png";
import logo from '../images/logo.png';

const Nav = () => {
    return (
        <header>
            <nav className="flex justify-center w-100 align-center">
                <div className="flex justify-between w-[1000px] align-center ml-25 mt-5">
                    <img src={logo} width='70' className="rounded-full"/>
                    <div className="flex gap-5 justify-center mt-3">
                        <Link to='/'>Home</Link>
                        <Link to='/menu'>Menu</Link>
                        <Link to='/contact'>Contact Us</Link>
                    </div>
                </div>
            </nav>

            <div className="flex justify-center align-center mt-10">
                <img src={mainImage} width={1500} className="mb-10"/>
            </div>
        </header>
    )
}

export default Nav;