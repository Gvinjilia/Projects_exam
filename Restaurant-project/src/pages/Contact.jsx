const Contact = () => {
    const handleSubmit = () => {
        // e.preventDefault();

        // const number = e.target.number.value;
        // const email = e.target.email.value;
        // const message = e.target.message.value;

        // const newObj = {
        //     number,
        //     email,
        //     message
        // }

        alert('We will contact you as soon as possible');

        // console.log(newObj);

        e.target.reset();
    }
    
    return (
        <>
            <form onSubmit={handleSubmit}>
                <input type="number" name="number" placeholder="Enter Your Phone number" required/>
                <br />
                <br />
                <input type="email" name="email" placeholder="Enter your email" required/>
                <br />
                <br />
                <input type="text" name="message" placeholder="Leave a message" required/>
                <button>Submit</button>
            </form>
        </>
    )
}

export default Contact;