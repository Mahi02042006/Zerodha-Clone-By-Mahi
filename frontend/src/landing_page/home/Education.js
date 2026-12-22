import React from 'react';
function Education() {
    return (
        <div className='container mt-5 p-5'>
            <div className='row p-5'>
                <div className='col-sm-12 col-lg-6 p-5'>
                    <img src='media/images/education.svg' style={{width:"90%"}}/>
                </div>
                <div className='col-sm-12 col-lg-6 p-5'>
                    <h1 className='mb-3'>Free and open market education</h1>
                    <p className='fs-4 mt-5'>Varsity, the largest online stocck education book in the world covering everything from the basics to advance trading. </p>
                    <a href='' className='text-center fs-5' style={{textDecoration:"None"}}>Varsity <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    <p className='fs-4 mt-5'>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                    <a href='' className='text-center fs-5' style={{textDecoration:"None"}}>TradingQ&A <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                </div>
            </div>
        </div>
    );
}

export default Education;