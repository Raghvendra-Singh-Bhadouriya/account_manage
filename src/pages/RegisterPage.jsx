import { Link, useNavigate } from "react-router-dom";
import { useReducer, useState } from "react";

const initialState = {
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
}

const reducer = (state, action) => {
    switch (action.type) {
        case "SET_FIELD":
            return{
                ...state,
                [action.name]: action.value
            }
        case "RESET":
            return initialState;
    
        default:
            return state;
    }
}

const RegisterPage = () => {
    const [ state, dispatch ] = useReducer(reducer, initialState);
    const [ passwordMatch, setPasswordMatch ] = useState(false);
    const [ userExists, setUserExists ] = useState(false);
    const navigate = useNavigate("/login")

    function handleChange(e){
        setPasswordMatch("")
        setUserExists("")
        dispatch({
            type: "SET_FIELD",
            name: e.target.name,
            value: e.target.value
        })
    }

    async function handleSubmit(e) {
  try {
    e.preventDefault();

    if (state.password !== state.confirmPassword) {
      console.log("Password not match");
      setPasswordMatch(true);
      return;
    }

    // ✅ Get user data before using it
    const existsInLocal = JSON.parse(localStorage.getItem("RegisterUser"));

    // ✅ Check if user already exists
    if (existsInLocal && existsInLocal.email === state.email) {
      setUserExists(true);
      console.log("User already exists");
      return;
    }

    // ✅ Save new user
    localStorage.setItem("RegisterUser", JSON.stringify(state));

    // ✅ Reset form and navigate
    dispatch({ type: "RESET" });
    console.log("User registered:", state);
    navigate("/login");

  } catch (error) {
    console.log("Error:", error.message);
  }

    }

    return(
        <>
        <div className="container border mt-5 p-4 w-50 m-auto">
            <h3 className="text-center mb-4">Create an Account</h3>

            <form onSubmit={handleSubmit}>
                {/* Full Name */}
                <label className="form-label">Full Name:</label>
                <input
                type="text"
                name="name"
                value={state.name}
                placeholder="Enter your full name"
                required
                className="form-control mb-3"
                onChange={handleChange}
                />

                {/* Email */}
                <label className="form-label">Email:</label>
                <input
                type="email"
                name="email"
                value={state.email}
                placeholder="Enter your email"
                required
                className="form-control mb-3"
                onChange={handleChange}
                />

                {/* Mobile Number */}
                <label className="form-label">Mobile Number:</label>
                <input
                type="tel"
                name="mobile"
                value={state.mobile}
                placeholder="Enter your mobile number"
                required
                className="form-control mb-3"
                maxLength="10"
                onChange={handleChange}
                />

                {/* Password */}
                <label className="form-label">Password:</label>
                <input
                type="password"
                name="password"
                value={state.password}
                placeholder="Enter your password"
                required
                className="form-control mb-3"
                onChange={handleChange}
                />

                {/* Confirm Password */}
                <label className="form-label">Confirm Password:</label>
                <input
                type="password"
                name="confirmPassword"
                value={state.confirmPassword}
                placeholder="Confirm your password"
                required
                className="form-control mb-4"
                onChange={handleChange}
                />
                {passwordMatch ? <p className="text-danger">Password is not Matched</p> : ""}

                {/* Submit Button */}
                <div className="text-center">
                    <button type="submit" className="btn btn-success w-50">
                        Register
                    </button>
                </div>

                {userExists ? <p className="text-center my-2">Already Registerd</p> : ""}

                {/* Login link */}
                <p className="text-center mt-3">
                    Already have an account?{" "}
                    <span className="text-primary fw-bold"><Link to="/login">Login</Link></span>
                </p>
           </form>
        </div>

    </>
    )
}

export default RegisterPage;