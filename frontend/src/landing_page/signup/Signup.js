// import React, { useState } from "react";
// import axios from "axios";
// import Navbar from "../Navbar";
// import Footer from "../Footer";
// import "./Signup.css";
// import { Link } from "react-router-dom";

// function SignUp() {
//     const [formData, setFormData] = useState({
//         name: "",
//         email: "",
//         password: "",
//     });

//     const [error, setError] = useState("");
//     const [loading, setLoading] = useState(false);

//     const handleChange = (e) => {
//         setFormData({
//             ...formData,
//             [e.target.name]: e.target.value,
//         });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setError("");
//         setLoading(true);

//         try {
//             const response = await axios.post(
//                 "http://https://zerodha-clone-by-mahi.onrender.com/api/auth/signup",
//                 formData,
//                 { withCredentials: true }
//             );

//             if (response.status === 201) {
//                 window.location.href = "/login";
//             }
//         } catch (err) {
//             setError(
//                 err.response?.data?.message ||
//                 "Unable to create account. Please try again."
//             );
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <>
//             <Navbar />

//             <div className="signup-container">
//                 <div className="signup-heading">
//                     <h2>Create your account</h2>
//                     <p>Start your investing journey with us.</p>
//                 </div>

//                 <div className="signup-card">
//                     <h4>Sign up</h4>
//                     <p className="signup-subtitle">
//                         Enter your details to create an account.
//                     </p>

//                     <form onSubmit={handleSubmit}>
//                         <div className="signup-form-group">
//                             <label htmlFor="name">Full Name</label>
//                             <input
//                                 type="text"
//                                 id="name"
//                                 name="name"
//                                 placeholder="Enter your full name"
//                                 value={formData.name}
//                                 onChange={handleChange}
//                                 required
//                             />
//                         </div>

//                         <div className="signup-form-group">
//                             <label htmlFor="email">Email Address</label>
//                             <input
//                                 type="email"
//                                 id="email"
//                                 name="email"
//                                 placeholder="Enter your email"
//                                 value={formData.email}
//                                 onChange={handleChange}
//                                 required
//                             />
//                         </div>

//                         <div className="signup-form-group">
//                             <label htmlFor="password">Password</label>
//                             <input
//                                 type="password"
//                                 id="password"
//                                 name="password"
//                                 placeholder="Create a password"
//                                 value={formData.password}
//                                 onChange={handleChange}
//                                 minLength={8}
//                                 required
//                             />
//                         </div>

//                         {error && <p className="signup-error">{error}</p>}

//                         <button
//                             type="submit"
//                             className="signup-button"
//                             disabled={loading}
//                         >
//                             {loading ? "Creating Account..." : "Create Account"}
//                         </button>
//                     </form>

//                     <p className="signup-terms">
//                         By creating an account, you agree to our
//                         <a href="#terms"> Terms & Conditions</a>.
//                     </p>

//                     <p className="signup-login">
//                         Already have an account?{" "}
//                         <Link to="/login">Login</Link>
//                     </p>
//                 </div>
//             </div>

//             <Footer />
//         </>
//     );
// }

// export default SignUp;


import React, { useState } from "react";
import axios from "axios";
import Navbar from "../Navbar";
import Footer from "../Footer";
import "./Signup.css";

function SignUp() {
    const [isLogin, setIsLogin] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");
        setLoading(true);

        try {
            const endpoint = isLogin
                ? "http://https://zerodha-clone-by-mahi.onrender.com/api/auth/login"
                : "http://https://zerodha-clone-by-mahi.onrender.com/api/auth/signup";

            const response = await axios.post(
                endpoint,
                formData,
                { withCredentials: true }
            );

            if (isLogin && response.status === 200) {
                // Login successful: open dashboard
                window.location.href = "http://localhost:3000";
            }

            if (!isLogin && response.status === 201) {
                // Signup successful: switch to login
                setSuccess("Account created successfully! Please log in.");

                setIsLogin(true);

                setFormData({
                    name: "",
                    email: formData.email,
                    password: "",
                });
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                (isLogin
                    ? "Unable to login. Please try again."
                    : "Unable to create account. Please try again.")
            );
        } finally {
            setLoading(false);
        }
    };

    const handleSwitch = () => {
        setIsLogin(!isLogin);
        setError("");
        setSuccess("");

        setFormData({
            name: "",
            email: "",
            password: "",
        });
    };

    return (
        <>
            <Navbar />

            <div className="signup-container">

                <div className="signup-heading">
                    <h2>
                        {isLogin
                            ? "Welcome Back!"
                            : "Create your account"}
                    </h2>

                    <p>
                        {isLogin
                            ? "Login to access your dashboard."
                            : "Start your investing journey with us."}
                    </p>
                </div>

                <div className="signup-card">

                    <h4>
                        {isLogin ? "Login" : "Sign up"}
                    </h4>

                    <p className="signup-subtitle">
                        {isLogin
                            ? "Enter your registered email and password."
                            : "Enter your details to create an account."}
                    </p>

                    <form onSubmit={handleSubmit}>

                        {!isLogin && (
                            <div className="signup-form-group">
                                <label htmlFor="name">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    placeholder="Enter your full name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        )}

                        <div className="signup-form-group">
                            <label htmlFor="email">
                                Email Address
                            </label>

                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="signup-form-group">
                            <label htmlFor="password">
                                Password
                            </label>

                            <input
                                type="password"
                                id="password"
                                name="password"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                minLength={8}
                                required
                            />
                        </div>

                        {error && (
                            <p className="signup-error">
                                {error}
                            </p>
                        )}

                        {success && (
                            <p className="signup-success">
                                {success}
                            </p>
                        )}

                        <button
                            type="submit"
                            className="signup-button"
                            disabled={loading}
                        >
                            {loading
                                ? (isLogin
                                    ? "Logging in..."
                                    : "Creating Account...")
                                : (isLogin
                                    ? "Login"
                                    : "Create Account")}
                        </button>

                    </form>

                    <p className="signup-login">
                        {isLogin
                            ? "Don't have an account? "
                            : "Already have an account? "}

                        <button
                            type="button"
                            onClick={handleSwitch}
                            className="signup-switch-button"
                        >
                            {isLogin ? "Sign up" : "Login"}
                        </button>
                    </p>

                    {!isLogin && (
                        <p className="signup-terms">
                            By creating an account, you agree to our
                            <a href="#terms"> Terms & Conditions</a>.
                        </p>
                    )}

                </div>
            </div>

            <Footer />
        </>
    );
}

export default SignUp;
