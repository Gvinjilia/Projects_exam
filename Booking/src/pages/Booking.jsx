import { useNavigate } from "react-router";

const Booking = () => {
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = {
            name: e.target.name.value,
            email: e.target.email.value,
            pass: e.target.pass.value,
            checkIn: e.target.checkIn.value,
            checkOut: e.target.checkOut.value
        }

        console.log(formData);

        localStorage.setItem('data', JSON.stringify(formData))
    }


    return (
        <>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Enter Name" name="name" required/>
                <input type="email" placeholder="Enter Email" name="email" required/>
                <input type="password" placeholder="Enter Password" name="pass"  required/>
                <input type="date" name="checkIn" required />
                <input type="date" name="checkOut" required />
                <button onClick={() => navigate('/confirmation')}>Submit</button>
            </form>
        </>
    )
}

export default Booking;