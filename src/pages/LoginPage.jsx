import { Link, useNavigate } from "react-router-dom";
import { useReducer, useState, useContext } from "react";
import { AuthContext } from "../context/authContext";

const initialState =  {
    email:"",
    password:""
}

const reducer = (state, action) => {
    switch (action.type) {
        case "SET_FIELD":
            return{
                ...state,
                [action.name]: action.value
            }
        case "RESET":
            return initialState
        
        default:
        return state
    }
}

const LoginPage = () => {
    const [ state, dispatch ] = useReducer(reducer, initialState);
    const [ mailError, setMailError ] = useState(false);
    const [ passwordError, setPasswordError ] = useState(false);
    const [ register, setRegister ] = useState(false);
    const navigate = useNavigate();
    const { Login } = useContext(AuthContext)

    function handleChange(e){
        setMailError(false)
        setPasswordError(false)
        setRegister(false);

        dispatch({
            type: "SET_FIELD",
            name: e.target.name,
            value: e.target.value
        })
    }
    function handleSubmit(e){
        e.preventDefault();
        
        //get data from local storage
        const getDataToLocal = JSON.parse(localStorage.getItem("RegisterUser"));
        console.log(getDataToLocal);

        if (!getDataToLocal) {
            console.log("No user found — please register first");
            setRegister(true)
            return;
        }

        //check login and register email is same or not
        if(state.email !== getDataToLocal.email){
            console.log("User not found")
            setMailError(true)
            return
        }
        
        //check login and register password is same or not
        if(state.password !== getDataToLocal.password){
            console.log("Password Incorrect")
            setPasswordError(true)
            return
        }

        navigate("/")
        Login();
        console.log("Login Successfully")
        dispatch({type: "RESET"})
    }

    return (
        <>
            <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
                <div className="container border rounded shadow p-4 w-50 bg-white">
                    <h2 className="text-center mb-4 text-primary">Login</h2>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Email:</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                className="form-control"
                                required
                                onChange={handleChange}
                            />
                            {mailError ? <p className="alert alert-danger mt-3">User not found</p> : ""}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Password:</label>
                            <input
                                type="password"
                                name="password"
                                placeholder="Enter your password"
                                className="form-control"
                                required
                                onChange={handleChange}
                            />
                            {passwordError ? <p className="alert alert-danger mt-3">Password Incorrect</p> : ""}
                        </div>

                        {register ? <p className="alert alert-danger mt-3">No user found — please register first</p> : ""}

                        <div className="text-center">
                            <button type="submit" className="btn btn-primary w-50 mt-3">
                                Log In
                            </button>
                        </div>
                    </form>

                    <p className="text-center mt-3">You don't have an account, <span className='text-success fw-bold' > <Link to="/register">Create One</Link></span></p>
                </div>
            </div>
        </>
    );
}

export default LoginPage;
