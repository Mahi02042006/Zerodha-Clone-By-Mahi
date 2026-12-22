
import React, { useState } from "react";
import "./Apps.css";

const Apps = () => {
    const [buyPrice, setBuyPrice] = useState("");
    const [sellPrice, setSellPrice] = useState("");
    const [quantity, setQuantity] = useState("");
    const [profit, setProfit] = useState(null);

    const calculateProfit = (e) => {
        e.preventDefault();

        const buy = Number(buyPrice);
        const sell = Number(sellPrice);
        const qty = Number(quantity);

        if (buy <= 0 || sell <= 0 || qty <= 0) {
            alert("Please enter valid positive values.");
            return;
        }

        setProfit((sell - buy) * qty);
    };

    const apps = [
        {
            name: "Market Watch",
            description: "Track stock prices and market movements.",
            icon: "📈"
        },
        {
            name: "IPO Tracker",
            description: "Explore IPOs and their listing information.",
            icon: "🏢"
        },
        {
            name: "Portfolio Analytics",
            description: "Analyze your investments and portfolio.",
            icon: "📊"
        },
        {
            name: "Market News",
            description: "Stay updated with stock market news.",
            icon: "📰"
        }
    ];

    return (
        <div className="apps-page">
            <div className="apps-header">
                <h2>Applications</h2>
                <p>Explore tools to make smarter investment decisions.</p>
            </div>

            {/* Profit and Loss Calculator */}
            <div className="calculator-card">
                <div className="calculator-heading">
                    <h3>Profit & Loss Calculator</h3>
                    <span>₹</span>
                </div>

                <p>Calculate your potential profit or loss on a stock.</p>

                <form onSubmit={calculateProfit}>
                    <div className="calculator-inputs">
                        <div>
                            <label>Buying Price (₹)</label>
                            <input
                                type="number"
                                min="0.01"
                                step="0.01"
                                placeholder="Enter buying price"
                                value={buyPrice}
                                onChange={(e) => setBuyPrice(e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <label>Selling Price (₹)</label>
                            <input
                                type="number"
                                min="0.01"
                                step="0.01"
                                placeholder="Enter selling price"
                                value={sellPrice}
                                onChange={(e) => setSellPrice(e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <label>Quantity</label>
                            <input
                                type="number"
                                min="1"
                                step="1"
                                placeholder="Enter quantity"
                                value={quantity}
                                onChange={(e) => setQuantity(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className="calculate-btn">
                        Calculate P&L
                    </button>
                </form>

                {profit !== null && (
                    <div className={`profit-result ${profit >= 0 ? "profit" : "loss"}`}>
                        <h4>{profit >= 0 ? "Your Profit" : "Your Loss"}</h4>
                        <h2>
                            ₹{Math.abs(profit).toLocaleString("en-IN", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                            })}
                        </h2>
                    </div>
                )}
            </div>

            {/* Other Applications */}
            <h3 className="available-apps-heading">Explore Applications</h3>

            <div className="apps-grid">
                {apps.map((app, index) => (
                    <div className="app-card" key={index}>
                        <div className="app-icon">{app.icon}</div>
                        <h4>{app.name}</h4>
                        <p>{app.description}</p>
                        <span className="app-explore">Explore →</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Apps;
