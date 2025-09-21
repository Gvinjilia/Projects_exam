const Home = () => {
    return (
        <>
            <main className="flex justify-center align-center">
                <div className="flex flex-col justify-center align-center">
                    <h1 className="text-3xl font-black mb-5">Welcome to The restaurant website</h1>
                    <p className="text-center mb-10">Discover delicious dishes made with passion and fresh ingredients. <br /> A perfect place to enjoy great food and warm hospitality.</p>
                </div>
            </main>
            <div className="flex justify-center gap-10">
                <div className="shadow-xs">
                    <p>Name: Margherita Pizza</p>
                    <p>Description: Classic Italian pizza topped with <br /> fresh  mozzarella, basil, and tomato sauce.</p>
                    <p>Category: Pizza</p>
                    <p>Price: 8.99</p>
                    <img src="https://www.tasteofhome.com/wp-content/uploads/2024/03/Margherita-Pizza-_EXPS_TOHVP24_275515_MF_02_28_1.jpg" width={300}/>
                </div>
                <div>
                    <p>Name: Margherita Pizza</p>
                    <p>Description: Classic Italian pizza topped with <br /> fresh  mozzarella, basil, and tomato sauce.</p>
                    <p>Category: Pizza</p>
                    <p>Price: 8.99</p>
                    <img src="https://atsloanestable.com/wp-content/uploads/2023/06/new-york-style-pizza2.jpg" width={300}/>
                </div>
            </div>
        </>
    )
}

export default Home;