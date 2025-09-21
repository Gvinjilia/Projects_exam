import { useState } from "react";
import menu from "../menu";

const MenuPage = () => {
    const [cart, setCart] = useState([]);
    let total = cart.reduce((sum, product) => sum + product.price * product.quantity, 0);

    const handleAddToCart = (product) => {
        const findProduct = menu.find((item) => item.id === product);
        const productAlreadyInCart = cart.find((item) => item.id === product);

        if(!productAlreadyInCart){
            setCart([...cart, findProduct]);
        } else {
            findProduct.quantity++;
        }
    }

    return (
        <>
            {menu.map((item, index) => {
                return (
                    <ul key={index}>
                        <li>Name: {item.name}</li>
                        <li>Description: {item.description}</li>
                        <li>Category: {item.category}</li>
                        <li>Price: {item.price}</li>
                        <img src={item.image} width={300} height={200} />

                        <button onClick={() => handleAddToCart(item.id)}>Add to Cart</button>
                        <br />
                    </ul>
                )
            })}

            <div className="bg-gray-400">
                {handleAddToCart ? (
                    cart.map((item, index) => (
                        <ul key={index}>
                            <br />
                            <li>Category: {item.category}</li>
                            <li>Name: {item.name}</li>
                            <li>Price: {item.price}</li>
                            <li>Quantity: {item.quantity}</li>
                            <img src={item.image} width={300}/>

                            <br />
                        </ul>
                    ))
                    ) : (
                        <p></p>
                )}

                <p>Total Price: {total.toFixed(2)}</p>
            </div>
        </>
    )
}

export default MenuPage;