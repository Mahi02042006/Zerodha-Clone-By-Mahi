// import React from 'react';
// function Hero() {
//     return (
//         <div className='container text-center'>
//             <div className='row p-5 mt-5 border-bottom'>
//                 <h1>Pricing</h1>
//                 <h3 className='mt-3 text-muted fs-5'>Free equity investments and flat ₹20 traday and F&O trades</h3>
//             </div>
//             <div className='row p-5 mt-5'>
//                 <div className='col-lg-4 col-sm-12 mt-3 p-4'>
//                     <img src='/media/images/pricing0.svg' style={{width:"100%"}}/>
//                     <h3 className=''>Free equity delivery</h3>
//                     <p className='text-muted'>All equity delivery Investments (NSE, BSE) are absolutely free - ₹0 brokerage</p>
//                 </div>
//                 <div className='col-lg-4 col-sm-12 mt-3 p-4'>
//                     <img src='media/images/IntradayTrades.svg' style={{}}/>
//                     <h3 className=''>Intraday and F&O trades</h3>
//                     <p className='text-muted'>Flat ₹20 or 0.03% (whichever is lower) per exected order on intraday trades across equity, currency, and commodity trades.</p>
//                 </div>
//                 <div className='col-lg-4 col-sm-12 mt-3 p-4'>
//                     <img src='/media/images/pricing0.svg' style={{width:"100%"}}/>
//                     <h3 className=''>Free direct MF</h3>
//                     <p className='text-muted'>Invest directly in mutual funds with ₹0 commission, lower costs, and complete transparency. </p>
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default Hero;




import React from 'react';

function Hero() {
    return (
        <div className='container text-center'>
            <div className='row p-5 mt-5 border-bottom'>
                <h1>Pricing</h1>
                <h3 className='mt-3 text-muted fs-5'>
                    Free equity investments and flat ₹20 traday and F&O trades
                </h3>
            </div>

            <div className='row p-5 mt-5'>
                <div className='col-lg-4 col-sm-12 mt-3 p-4'>
                    <img
                        src={`${process.env.PUBLIC_URL}/media/images/pricing0.svg`}
                        style={{ width: "100%" }}
                        alt="Free equity delivery"
                    />
                    <h3>Free equity delivery</h3>
                    <p className='text-muted'>
                        All equity delivery Investments (NSE, BSE) are absolutely free - ₹0 brokerage
                    </p>
                </div>

                <div className='col-lg-4 col-sm-12 mt-3 p-4'>
                    <img
                        src={`${process.env.PUBLIC_URL}/media/images/intradayTrades.svg`}
                        className="img-fluid"
                        alt="Intraday and F&O trades"
                    />
                    <h3>Intraday and F&O trades</h3>
                    <p className='text-muted'>
                        Flat ₹20 or 0.03% (whichever is lower) per exected order on intraday trades across equity, currency, and commodity trades.
                    </p>
                </div>

                <div className='col-lg-4 col-sm-12 mt-3 p-4'>
                    <img
                        src={`${process.env.PUBLIC_URL}/media/images/pricing0.svg`}
                        style={{ width: "100%" }}
                        alt="Free direct MF"
                    />
                    <h3>Free direct MF</h3>
                    <p className='text-muted'>
                        Invest directly in mutual funds with ₹0 commission, lower costs, and complete transparency.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Hero;