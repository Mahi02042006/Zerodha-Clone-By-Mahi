// // import React, { useState } from "react";

// // import { Link } from "react-router-dom";

// // const Menu = () => {
// //   const [selectedMenu, setSelectedMenu] = useState(0);
// //   const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

// //   const handleMenuClick = (index) => {
// //     setSelectedMenu(index);
// //   };

// //   const handleProfileClick = (index) => {
// //     setIsProfileDropdownOpen(!isProfileDropdownOpen);
// //   };

// //   const menuClass = "menu";
// //   const activeMenuClass = "menu selected";

// //   return (
// //     <div className="menu-container">
// //       <img src="logo.png" style={{ width: "50px" }} />
// //       <div className="menus">
// //         <ul>
// //           <li>
// //             <Link
// //               style={{ textDecoration: "none" }}
// //               to="/"
// //               onClick={() => handleMenuClick(0)}
// //             >
// //               <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>
// //                 Dashboard
// //               </p>
// //             </Link>
// //           </li>
// //           <li>
// //             <Link
// //               style={{ textDecoration: "none" }}
// //               to="/orders"
// //               onClick={() => handleMenuClick(1)}
// //             >
// //               <p className={selectedMenu === 1 ? activeMenuClass : menuClass}>
// //                 Orders
// //               </p>
// //             </Link>
// //           </li>
// //           <li>
// //             <Link
// //               style={{ textDecoration: "none" }}
// //               to="/holdings"
// //               onClick={() => handleMenuClick(2)}
// //             >
// //               <p className={selectedMenu === 2 ? activeMenuClass : menuClass}>
// //                 Holdings
// //               </p>
// //             </Link>
// //           </li>
// //           <li>
// //             <Link
// //               style={{ textDecoration: "none" }}
// //               to="/positions"
// //               onClick={() => handleMenuClick(3)}
// //             >
// //               <p className={selectedMenu === 3 ? activeMenuClass : menuClass}>
// //                 Positions
// //               </p>
// //             </Link>
// //           </li>
// //           <li>
// //             <Link
// //               style={{ textDecoration: "none" }}
// //               to="/funds"
// //               onClick={() => handleMenuClick(4)}
// //             >
// //               <p className={selectedMenu === 4 ? activeMenuClass : menuClass}>
// //                 Funds
// //               </p>
// //             </Link>
// //           </li>
// //           <li>
// //             <Link
// //               style={{ textDecoration: "none" }}
// //               to="/apps"
// //               onClick={() => handleMenuClick(6)}
// //             >
// //               <p className={selectedMenu === 6 ? activeMenuClass : menuClass}>
// //                 Apps
// //               </p>
// //             </Link>
// //           </li>
// //         </ul>
// //         <hr />
// //         <div className="profile" onClick={handleProfileClick}>
// //           <div className="avatar">ZMU</div>
// //           <p className="username">USERID</p>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Menu;


// import React, { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";

// const Menu = () => {
//     const [selectedMenu, setSelectedMenu] = useState(0);
//     const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
//     const [user, setUser] = useState(null);

//     const navigate = useNavigate();

//     useEffect(() => {
//         axios.get("https://zerodha-clone-by-mahi.onrender.com/api/auth/me", {
//             withCredentials: true
//         })
//         .then((res) => {
//             setUser(res.data.user);
//         })
//         .catch((err) => {
//             console.log("Error fetching user:", err);
//         });
//     }, []);

//     const handleMenuClick = (index) => {
//         setSelectedMenu(index);
//         setIsProfileDropdownOpen(false);
//     };

//     const handleProfileClick = () => {
//         setIsProfileDropdownOpen((prev) => !prev);
//     };

//     const handleLogout = async () => {
//         try {
//             await axios.post(
//                 "https://zerodha-clone-by-mahi.onrender.com/api/auth/logout",
//                 {},
//                 { withCredentials: true }
//             );

//             setUser(null);
//             setIsProfileDropdownOpen(false);
//             window.location.href = "http://localhost:3001/signup";
//         } catch (error) {
//             console.log("Logout error:", error);
//         }
//     };

//     const menuClass = "menu";
//     const activeMenuClass = "menu selected";

//     const userName = user?.name || "USERID";
//     const userEmail = user?.email || "Loading profile...";

//     const initials = user?.name
//         ? user.name.split(" ").map((word) => word[0]).join("").slice(0, 3).toUpperCase()
//         : "ZMU";

//     return (
//         <div className="menu-container">
//             <img src="logo.png" style={{ width: "50px" }} alt="Logo" />

//             <div className="menus">
//                 <ul>
//                     <li>
//                         <Link to="/" style={{ textDecoration: "none" }}
//                             onClick={() => handleMenuClick(0)}>
//                             <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>
//                                 Dashboard
//                             </p>
//                         </Link>
//                     </li>

//                     <li>
//                         <Link to="/orders" style={{ textDecoration: "none" }}
//                             onClick={() => handleMenuClick(1)}>
//                             <p className={selectedMenu === 1 ? activeMenuClass : menuClass}>
//                                 Orders
//                             </p>
//                         </Link>
//                     </li>

//                     <li>
//                         <Link to="/holdings" style={{ textDecoration: "none" }}
//                             onClick={() => handleMenuClick(2)}>
//                             <p className={selectedMenu === 2 ? activeMenuClass : menuClass}>
//                                 Holdings
//                             </p>
//                         </Link>
//                     </li>

//                     <li>
//                         <Link to="/positions" style={{ textDecoration: "none" }}
//                             onClick={() => handleMenuClick(3)}>
//                             <p className={selectedMenu === 3 ? activeMenuClass : menuClass}>
//                                 Positions
//                             </p>
//                         </Link>
//                     </li>

//                     <li>
//                         <Link to="/funds" style={{ textDecoration: "none" }}
//                             onClick={() => handleMenuClick(4)}>
//                             <p className={selectedMenu === 4 ? activeMenuClass : menuClass}>
//                                 Funds
//                             </p>
//                         </Link>
//                     </li>

//                     <li>
//                         <Link to="/apps" style={{ textDecoration: "none" }}
//                             onClick={() => handleMenuClick(5)}>
//                             <p className={selectedMenu === 5 ? activeMenuClass : menuClass}>
//                                 Apps
//                             </p>
//                         </Link>
//                     </li>
//                 </ul>

//                 <hr />

//                 <div className="profile-wrapper">
//                     <div className="profile" onClick={handleProfileClick}>
//                         <div className="avatar">{initials}</div>
//                         <p className="username">{userName}</p>
//                     </div>

//                     {isProfileDropdownOpen && (
//                         <div className="profile-dropdown">
//                             <div className="profile-dropdown-header">
//                                 <div className="avatar dropdown-avatar">
//                                     {initials}
//                                 </div>

//                                 <div>
//                                     <h4>{userName}</h4>
//                                     <p>{userEmail}</p>
//                                 </div>
//                             </div>

//                             <hr />

//                             <div className="profile-dropdown-info">
//                                 <p>Account</p>
//                                 <strong>{userEmail}</strong>
//                             </div>

//                             <button
//                                 className="logout-btn"
//                                 onClick={handleLogout}
//                             >
//                                 Logout
//                             </button>
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Menu;



import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Menu = () => {
    const [selectedMenu, setSelectedMenu] = useState(0);
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await axios.get(
                    "https://zerodha-clone-by-mahi.onrender.com/api/auth/me",
                    { withCredentials: true }
                );

                setUser(res.data.user);
            } catch (error) {
                console.error(
                    "Error fetching user:",
                    error.response?.data || error.message
                );
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    const handleMenuClick = (index) => {
        setSelectedMenu(index);
        setIsProfileDropdownOpen(false);
    };

    const handleProfileClick = () => {
        setIsProfileDropdownOpen((prev) => !prev);
    };

    const handleLogout = async () => {
        try {
            await axios.post(
                "https://zerodha-clone-by-mahi.onrender.com/api/auth/logout",
                {},
                { withCredentials: true }
            );

            setUser(null);
            setIsProfileDropdownOpen(false);

            window.location.href = "https://zerodha-clone-by-mahi.vercel.app/signup";
        } catch (error) {
            console.error(
                "Logout error:",
                error.response?.data || error.message
            );
        }
    };

    const menuClass = "menu";
    const activeMenuClass = "menu selected";

    const userName = loading
        ? "Loading..."
        : user?.name || "Guest";

    const userEmail = loading
        ? "Loading profile..."
        : user?.email || "Please login again.";

    const initials = user?.name
        ? user.name
            .split(" ")
            .map((word) => word[0])
            .join("")
            .slice(0, 3)
            .toUpperCase()
        : "ZMU";

    return (
        <div className="menu-container">
            <img
                src="logo.png"
                style={{ width: "50px" }}
                alt="Logo"
            />

            <div className="menus">
                <ul>
                    <li>
                        <Link
                            to="/"
                            style={{ textDecoration: "none" }}
                            onClick={() => handleMenuClick(0)}
                        >
                            <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>
                                Dashboard
                            </p>
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="/orders"
                            style={{ textDecoration: "none" }}
                            onClick={() => handleMenuClick(1)}
                        >
                            <p className={selectedMenu === 1 ? activeMenuClass : menuClass}>
                                Orders
                            </p>
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="/holdings"
                            style={{ textDecoration: "none" }}
                            onClick={() => handleMenuClick(2)}
                        >
                            <p className={selectedMenu === 2 ? activeMenuClass : menuClass}>
                                Holdings
                            </p>
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="/positions"
                            style={{ textDecoration: "none" }}
                            onClick={() => handleMenuClick(3)}
                        >
                            <p className={selectedMenu === 3 ? activeMenuClass : menuClass}>
                                Positions
                            </p>
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="/funds"
                            style={{ textDecoration: "none" }}
                            onClick={() => handleMenuClick(4)}
                        >
                            <p className={selectedMenu === 4 ? activeMenuClass : menuClass}>
                                Funds
                            </p>
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="/apps"
                            style={{ textDecoration: "none" }}
                            onClick={() => handleMenuClick(5)}
                        >
                            <p className={selectedMenu === 5 ? activeMenuClass : menuClass}>
                                Apps
                            </p>
                        </Link>
                    </li>
                </ul>

                <hr />

                <div className="profile-wrapper">
                    <div
                        className="profile"
                        onClick={handleProfileClick}
                    >
                        <div className="avatar">{initials}</div>
                        <p className="username">{userName}</p>
                    </div>

                    {isProfileDropdownOpen && (
                        <div className="profile-dropdown">
                            <div className="profile-dropdown-header">
                                <div className="avatar dropdown-avatar">
                                    {initials}
                                </div>

                                <div>
                                    <h4>{userName}</h4>
                                    <p>{userEmail}</p>
                                </div>
                            </div>

                            <hr />

                            <div className="profile-dropdown-info">
                                <p>Account</p>
                                <strong>{userEmail}</strong>
                            </div>

                            {loading ? (
                                <p>Fetching account details...</p>
                            ) : user ? (
                                <button
                                    className="logout-btn"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </button>
                            ) : (
                                <button
                                    className="logout-btn"
                                    onClick={() => {
                                        window.location.href = "https://zerodha-clone-by-mahi.vercel.app/signup";
                                    }}
                                >
                                    Login
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Menu;
