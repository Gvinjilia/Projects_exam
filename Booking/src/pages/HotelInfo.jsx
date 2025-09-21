import { useParams } from "react-router";
import { hotels } from "./array";
import Booking from "./Booking";

const HotelInfo = () => {
    const { id } = useParams();

    const hotel = hotels.find((hotel) => hotel.id == id);

    if(!hotel){
        return (
            <p>Hotel Not Found</p>
        )
    }

    return (
        <>
            <h2>{hotel.name}</h2>
            <img src={hotel.image} alt={hotel.name}/>
            <p>{hotel.description}</p>
            <Booking />
        </>
    )
}

export default HotelInfo;