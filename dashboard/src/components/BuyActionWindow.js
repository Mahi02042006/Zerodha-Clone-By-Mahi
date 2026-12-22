// // import React, { useState } from "react";
// // import { Link } from "react-router-dom";

// // import axios from "axios";

// // import GeneralContext from "./GeneralContext";

// // import "./BuyActionWindow.css";

// // const BuyActionWindow = ({ uid }) => {
// //   const [stockQuantity, setStockQuantity] = useState(1);
// //   const [stockPrice, setStockPrice] = useState(0.0);

// //   const handleBuyClick = () => {
// //     axios.post("http://https://zerodha-clone-by-mahi.onrender.com/newOrder", {
// //       name: uid,
// //       qty: stockQuantity,
// //       price: stockPrice,
// //       mode: "BUY",
// //     });

// //     GeneralContext.closeBuyWindow();
// //   };

// //   const handleCancelClick = () => {
// //     GeneralContext.closeBuyWindow();
// //   };

// //   return (
// //     <div className="container" id="buy-window" draggable="true">
// //       <div className="regular-order">
// //         <div className="inputs">
// //           <fieldset>
// //             <legend>Qty.</legend>
// //             <input
// //               type="number"
// //               name="qty"
// //               id="qty"
// //               onChange={(e) => setStockQuantity(e.target.value)}
// //               value={stockQuantity}
// //             />
// //           </fieldset>
// //           <fieldset>
// //             <legend>Price</legend>
// //             <input
// //               type="number"
// //               name="price"
// //               id="price"
// //               step="0.05"
// //               onChange={(e) => setStockPrice(e.target.value)}
// //               value={stockPrice}
// //             />
// //           </fieldset>
// //         </div>
// //       </div>

// //       <div className="buttons">
// //         <span>Margin required ₹140.65</span>
// //         <div>
// //           <Link className="btn btn-blue" onClick={handleBuyClick}>
// //             Buy
// //           </Link>
// //           <Link to="" className="btn btn-grey" onClick={handleCancelClick}>
// //             Cancel
// //           </Link>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default BuyActionWindow;



// import React, { useState, useContext } from "react";
// import { Link } from "react-router-dom";
// import axios from "axios";

// import GeneralContext from "./GeneralContext";
// import "./BuyActionWindow.css";

// const BuyActionWindow = ({ uid }) => {
//   const [stockQuantity, setStockQuantity] = useState(1);
//   const [stockPrice, setStockPrice] = useState(0.0);

//   const { closeBuyWindow } = useContext(GeneralContext);

//   const handleBuyClick = async () => {
//     try {
//       const response = await axios.post("http://https://zerodha-clone-by-mahi.onrender.com/newOrder", {
//         name: uid,
//         qty: stockQuantity,
//         price: stockPrice,
//         mode: "BUY",
//       });

//       console.log(response.data);
//       closeBuyWindow();

//     } catch (error) {
//       console.error("Error placing order:", error);
//     }
//   };

//   const handleCancelClick = () => {
//     closeBuyWindow();
//   };

//   return (
//     <div className="container" id="buy-window" draggable="true">
//       <div className="regular-order">
//         <div className="inputs">
//           <fieldset>
//             <legend>Qty.</legend>
//             <input
//               type="number"
//               name="qty"
//               id="qty"
//               onChange={(e) => setStockQuantity(e.target.value)}
//               value={stockQuantity}
//             />
//           </fieldset>

//           <fieldset>
//             <legend>Price</legend>
//             <input
//               type="number"
//               name="price"
//               id="price"
//               step="0.05"
//               onChange={(e) => setStockPrice(e.target.value)}
//               value={stockPrice}
//             />
//           </fieldset>
//         </div>
//       </div>

//       <div className="buttons">
//         <span>Margin required ₹140.65</span>

//         <div>
//           <button className="btn btn-blue" onClick={handleBuyClick}>
//             Buy
//           </button>

//           <button className="btn btn-grey" onClick={handleCancelClick}>
//             Cancel
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BuyActionWindow;



import React, { useState, useContext } from "react";
import axios from "axios";

import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid }) => {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);

  const { closeBuyWindow } = useContext(GeneralContext);

  const handleBuyClick = async () => {
    try {
      const response = await axios.post(
        "http://https://zerodha-clone-by-mahi.onrender.com/newOrder",
        {
          name: uid,
          qty: stockQuantity,
          price: stockPrice,
          mode: "BUY",
        },
        {
          withCredentials: true,
        }
      );

      console.log("Order response:", response.data);
      closeBuyWindow();

    } catch (error) {
      console.error(
        "Error placing order:",
        error.response?.data || error.message
      );
    }
  };

  const handleCancelClick = () => {
    closeBuyWindow();
  };

  return (
    <div className="container" id="buy-window" draggable="true">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              min="1"
              onChange={(e) => setStockQuantity(e.target.value)}
              value={stockQuantity}
            />
          </fieldset>

          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              min="0.01"
              step="0.05"
              onChange={(e) => setStockPrice(e.target.value)}
              value={stockPrice}
            />
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>Margin required ₹140.65</span>

        <div>
          <button className="btn btn-blue" onClick={handleBuyClick}>
            Buy
          </button>

          <button className="btn btn-grey" onClick={handleCancelClick}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;
