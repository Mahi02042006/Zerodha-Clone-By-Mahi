// import React, { useEffect } from 'react';
// import ReactDOM from 'react-dom/client';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import './index.css';

// import HomePage from './landing_page/home/HomePage';
// import SupportPage from './landing_page/support/SupportPage';
// import AboutPage from './landing_page/about/AboutPage';
// import PricingPage from './landing_page/pricing/PricingPage';
// import Signup from './landing_page/signup/Signup';
// import NotFound from './landing_page/NotFound';
// import ProductsPage from './landing_page/products/ProductsPage';
// import Signup from './landing_page/signup/Signup';
// function App() {
//     useEffect(() => {
//         alert("This website is a practice project created for educational and demonstration purposes only. It is inspired by Zerodha's website and does not provide any real trading, investment, brokerage, or financial services. No actual transactions can be performed through this platform. All information and features are for demonstration purposes only and should not be considered financial advice. This project is not affiliated with or endorsed by Zerodha.");
//     }, []);
//     return (
//         <BrowserRouter>
//             <Routes>
//                 <Route path='/' element={<HomePage />} />
//                 <Route path='/signup' element={<Signup />} />
//                 <Route path='/about' element={<AboutPage />} />
//                 <Route path='/products' element={<ProductsPage />} />
//                 <Route path='/pricing' element={<PricingPage />} />
//                 <Route path='/support' element={<SupportPage />} />
//                 <Route path="/signup" element={<Signup />} />
//                 <Route path="/login" element={<Login />} />
//                 <Route path='*' element={<NotFound />} />
//             </Routes>
//         </BrowserRouter>
//     );
// }
// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(<App />);



import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';

import HomePage from './landing_page/home/HomePage';
import SupportPage from './landing_page/support/SupportPage';
import AboutPage from './landing_page/about/AboutPage';
import PricingPage from './landing_page/pricing/PricingPage';
import ProductsPage from './landing_page/products/ProductsPage';
import Signup from './landing_page/signup/Signup';
import NotFound from './landing_page/NotFound';

function App() {
    useEffect(() => {
        alert("This website is a practice project created for educational and demonstration purposes only. It is inspired by Zerodha's website and does not provide any real trading, investment, brokerage, or financial services. No actual transactions can be performed through this platform. All information and features are for demonstration purposes only and should not be considered financial advice. This project is not affiliated with or endorsed by Zerodha.");
    }, []);

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/pricing" element={<PricingPage />} />
                <Route path="/support" element={<SupportPage />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

