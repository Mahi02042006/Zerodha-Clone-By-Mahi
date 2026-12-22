import React from 'react';
import { Link } from "react-router-dom";
function Universe() {
    return (
        <div className='container mt-5'>
            <div className='row text-center'>
                <p className='fs-5'>Want to know more about our technology stack? check out the <Link to="https://zerodha.tech/" style={{textDecoration:"None", color:"Grey"}}>Zerodha.tech</Link> blog</p>
            </div>
            <div className='row text-center'>
                <h1>The Zerodha Universe</h1>
                <p className='fs-6'>Extend your trading and investment experience even further with our partner platforms</p>
                <div className='col-lg-4 col-sm-12 p-3'>
                    <img src='/media/images/smallcaseLogo.png' />
                    <p className='text-small text-muted'>Thematic investment platform</p>
                </div>
                <div className='col-lg-4 col-sm-12 p-3'>
                    <img src='/media/images/streakLogo.png' style={{ width: "50%" }} />
                    <p className='text-small text-muted'>Algo & Strategy platform</p>
                </div>
                <div className='col-lg-4 col-sm-12 p-3'>
                    <img src='media/images/sensibullLogo.svg' style={{ width: "75%" }} />
                    <p className='text-small text-muted mt-3'>Options trading platform</p>
                </div>
            </div>
            <div className='row text-center'>
                <div className='col-lg-4 col-sm-12 p-3'>
                    <img src='/media/images/zerodhaFundhouse.png' style={{ width: "70%" }} />
                    <p className='text-small text-muted mt-3'>Asset management</p>
                </div>
                <div className='col-lg-4 col-sm-12 p-3'>
                    <img src='/media/images/goldenpiLogo.png' style={{ width: "60%" }} />
                    <p className='text-small text-muted mt-3'>Bonds trading platform</p>
                </div>
                <div className='col-lg-4 col-sm-12 p-3'>
                    <img src='media/images/dittoLogo.png' style={{ width: "40%" }} />
                    <p className='text-small text-muted mt-4'>Mutual Fund Investing Platform</p>
                </div>
                <div className='mt-5'>
                    <Link to="/signup" className="btn btn-primary px-5 py-2">
                        Sign Up Now
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Universe;