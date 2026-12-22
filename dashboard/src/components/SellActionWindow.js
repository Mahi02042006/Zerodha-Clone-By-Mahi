
// import React, { useState, useContext } from "react";
// import axios from "axios";
// import GeneralContext from "./GeneralContext";
// import "./BuyActionWindow.css";

// const SellActionWindow = ({ uid }) => {
//     const [stockQuantity, setStockQuantity] = useState(1);
//     const [stockPrice, setStockPrice] = useState(0);
//     const [error, setError] = useState("");

//     const { closeSellWindow } = useContext(GeneralContext);

//     const handleSellClick = async () => {
//         try {
//             setError("");

//             if (Number(stockQuantity) <= 0 || Number(stockPrice) <= 0) {
//                 setError("Quantity and price must be greater than zero.");
//                 return;
//             }

//             const response = await axios.post(
//                 "http://https://zerodha-clone-by-mahi.onrender.com/newOrder",
//                 {
//                     name: uid,
//                     qty: Number(stockQuantity),
//                     price: Number(stockPrice),
//                     mode: "SELL",
//                 }
//             );

//             if (response.status === 201) {
//                 closeSellWindow();
//             }
//         } catch (err) {
//             setError(
//                 err.response?.data?.message || "Unable to sell stock."
//             );
//         }
//     };

//     return (
//         <div className="container" id="buy-window">
//             <div className="regular-order">
//                 <div className="inputs">
//                     <fieldset>
//                         <legend>Qty.</legend>
//                         <input
//                             type="number"
//                             min="1"
//                             value={stockQuantity}
//                             onChange={(e) => setStockQuantity(e.target.value)}
//                         />
//                     </fieldset>

//                     <fieldset>
//                         <legend>Price</legend>
//                         <input
//                             type="number"
//                             min="0.01"
//                             step="0.05"
//                             value={stockPrice}
//                             onChange={(e) => setStockPrice(e.target.value)}
//                         />
//                     </fieldset>
//                 </div>
//             </div>

//             {error && <p style={{ color: "red" }}>{error}</p>}

//             <div className="buttons">
//                 <span>Sell {uid}</span>

//                 <div>
//                     <button
//                         className="btn btn-blue"
//                         onClick={handleSellClick}
//                     >
//                         Sell
//                     </button>

//                     <button
//                         className="btn btn-grey"
//                         onClick={closeSellWindow}
//                     >
//                         Cancel
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default SellActionWindow;

import React, { useState, useContext } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const SellActionWindow = ({ uid }) => {
    const [stockQuantity, setStockQuantity] = useState(1);
    const [stockPrice, setStockPrice] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const { closeSellWindow } = useContext(GeneralContext);

    const handleSellClick = async () => {
        try {
            setError("");

            if (
                !Number.isInteger(Number(stockQuantity)) ||
                Number(stockQuantity) <= 0 ||
                Number(stockPrice) <= 0
            ) {
                setError("Please enter a valid quantity and price.");
                return;
            }

            setLoading(true);

            const response = await axios.post(
                "http://https://zerodha-clone-by-mahi.onrender.com/newOrder",
                {
                    name: uid,
                    qty: Number(stockQuantity),
                    price: Number(stockPrice),
                    mode: "SELL",
                },
                {
                    withCredentials: true,
                }
            );

            console.log("SELL SUCCESS:", response.data);
            closeSellWindow();

        } catch (err) {
            console.error("SELL ERROR:", err.response?.data || err.message);

            setError(
                err.response?.data?.message || "Unable to sell stock."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container" id="buy-window">
            <div className="regular-order">
                <div className="inputs">
                    <fieldset>
                        <legend>Qty.</legend>
                        <input
                            type="number"
                            min="1"
                            value={stockQuantity}
                            onChange={(e) => setStockQuantity(e.target.value)}
                        />
                    </fieldset>

                    <fieldset>
                        <legend>Price</legend>
                        <input
                            type="number"
                            min="0.01"
                            step="0.05"
                            value={stockPrice}
                            onChange={(e) => setStockPrice(e.target.value)}
                        />
                    </fieldset>
                </div>
            </div>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <div className="buttons">
                <span>Sell {uid}</span>

                <div>
                    <button
                        className="btn btn-blue"
                        onClick={handleSellClick}
                        disabled={loading}
                    >
                        {loading ? "Processing..." : "Sell"}
                    </button>

                    <button
                        className="btn btn-grey"
                        onClick={closeSellWindow}
                        disabled={loading}
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SellActionWindow;
