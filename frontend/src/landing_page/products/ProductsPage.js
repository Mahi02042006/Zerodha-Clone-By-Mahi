import React from 'react';
import Hero from './Hero';
import LeftSection from './LeftSection';
import RightSection from './RightSection';
import Navbar from '../Navbar';
import Footer from '../Footer';
import Universe from './Universe';

function ProductsPage() {
    return (
        <>
            <Navbar />
            <Hero  />
            <LeftSection  
                imageURL="media/images/kite.png" 
                productName="Kite" 
                productDescription="Our ultra-fast flagship tracing platform with streaming market data, advanced charts, an elegant UI and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."  
                tryDemo="" 
                learnMore="" 
                googlePlay="" 
                appStore=""
            />
            <RightSection 
                imageURL="media/images/console.png" 
                productName="Console" 
                productDescription="The central dashboard for your Zerodha account. Gain insights into your trades and investment with in-depth reports and visualisations"        
                learnMore="" 
            />
            <LeftSection  
                imageURL="media/images/coin.png" 
                productName="Coin" 
                productDescription="Buy direct mutual funds online, commision free, delivered directly to you Demat account. Enjoy the investment experience on your Android and iOS devices."  
                tryDemo="" 
                learnMore="" 
                googlePlay="" 
                appStore=""
            />
            <RightSection 
                imageURL="media/images/kiteconnect.png" 
                productName="Kite Connect API" 
                productDescription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."        
                learnMore="" />
            <LeftSection  
                imageURL="media/images/varsity.png" 
                productName="Varsity Mobile" 
                productDescription="An easy to grasp collection of stock market lessons with in-depth coveragge and illustrations. Content is broken down into bite-size cards to help you learn on the go."        tryDemo="" 
                learnMore="" 
                googlePlay="" 
                appStore=""
            />
            <Universe/>
            <Footer />

        </>
      );
}

export default ProductsPage;