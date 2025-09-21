import { createContext } from "react";

export const BookingContext = createContext();

const BookingContextProvider = ({children}) => {
    
    <BookingContext.Provider>
        {children}
    </BookingContext.Provider>
}

export default BookingContextProvider;