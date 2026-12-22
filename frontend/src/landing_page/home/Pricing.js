import React from 'react';
function Pricing() {
    return (
      <div className='container mb-5'>
        <div className='row'>
            <div className='col-4'>
                <h1 className='mb-3'>Unbeatable Pricing</h1>
                <p className='fs-4 text-muted'>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                <a href='' className='text-center fs-5' style={{textDecoration:"None"}}>See Pricing <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
            </div>

            <div className='col-2'></div>

            <div className='col-6'>
                <div className='row text-center'>
                    <div className='col-lg-6 col-sm-12 p-3 border'>
                        <h1 className='mb-3'>₹0</h1>
                        <p>Free equity delivery and <br></br>direct mutual funds</p>
                    </div>
                    <div className='col-lg-6 col-sm-12 p-3 m border'>
                        <h1 className='mb-3'>₹20</h1>
                        <p>Intraday and F&O</p>
                    </div>
                </div>
            </div>
        </div>

      </div>
    );
}

export default Pricing;