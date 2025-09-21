import { Link } from "react-router";

const Nav = () => {

    return (
        <>
            <header>
                <nav>
                    <li><Link to='/'>Home</Link></li>
                    <li><Link to='/hotels'>Destinations</Link></li>
                </nav>
            </header>
        </>
    )
}

export default Nav;