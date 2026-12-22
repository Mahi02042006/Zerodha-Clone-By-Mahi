import React from 'react';
function Stats() {
    return (
        <div className='container p-5'>
            <div className='row p-5'>
                <div className='col-sm-12 col-lg-6 p-5'>
                    <h1>Trust with confidence</h1>
                    <h2 className='mt-5'>Customer-first always</h2>
                    <p className='fs-5 text-muted'>That's why 1.3+ crore customers trust Zerodha with ₹3.5+ lakh crores worth of equity investments.</p>
                    <h2 className='mt-5'>No spam or grimmicks</h2>
                    <p className='fs-5 text-muted'>No grimmicks, spam, "gamification",or annoying push notifications. High quality apps that you use at pace, the way you like.</p>
                    <h2 className='mt-5'>The Zerodha universe</h2>
                    <p className='fs-5 text-muted'>Not just an app,but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored specific to your needs.</p>
                    <h2 className='mt-5'>Do better with money</h2>
                    <p className='fs-5 text-muted'>With initiatives like Nudge and Kill Switch, we don't just facilitate transsactions, but actively help you do better with your money.</p>
                </div>
                <div className='col-sm-12 col-lg-6 p-5'>
                    <img src='media/images/ecosystem.png' className='text-center' style={{ width: "90%" }} />
                    <div className="d-flex flex-wrap justify-content-center gap-3">
                        <a
                            href=""
                            className="text-center fs-5"
                            style={{ textDecoration: "none" }}
                        >
                            Explore our products <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
                        </a>

                        <a
                            href=""
                            className="text-center fs-5"
                            style={{ textDecoration: "none" }}
                        >
                            Try Kite Demo
                        </a>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default Stats;