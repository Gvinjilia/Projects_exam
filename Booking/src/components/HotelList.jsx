import { useNavigate } from "react-router";
import { hotels } from "../pages/array";
import { useMemo, useState } from "react";

const HotelList = () => {
    const navigate = useNavigate();
    const [search, setSearch] = useState('');

    const filtered = useMemo(() => {
        return hotels.filter((hotel) => {
            return hotel.name.toLowerCase().includes(search.toLowerCase());
        })
    }, [search])

    return (
        <>
            <input type="text" placeholder="Enter Hotel Name" required onChange={(e) => setSearch(e.target.value)} />
            {filtered.map((item, index) => (
                <div key={index}>
                    <li>{item.name}</li>
                    <img src={item.image} />
                    <p>{item.description}</p>
                    <button onClick={() => navigate(`/hotel/${item.id}`)}>Book</button>
                </div>
            ))}
        </>
    )
}

export default HotelList;