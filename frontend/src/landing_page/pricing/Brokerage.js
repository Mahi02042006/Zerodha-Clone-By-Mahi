import React from 'react';
function Brokerage() {
    return (
        <div className='container border-top'>
            <div className='row mt-5'>
                <div className='col-sm-9 col-lg-8'>
                    <h3 style={{color:"	#447bbd"}} className='text-center'>Brokerage Calculator</h3>
                    <ul className='mt-5 text-muted text-left fs-6' style={{textAlign:"left", lineHeight:"2.5"}}>
                        <li>Call & Trade and RMS auto squareoff. Additional charges of ₹50 + GST per order.</li>
                        <li>Digital contract notes will be ssent via e-mail.</li>
                        <li>Physical copies of contract notes, if required, shall be charged ₹20 per conttract note. Courier charges apply.</li>
                        <li>For NRI account (non-PIS), 0.5% or ₹100 per execcuted order for equity (whichever is lower).</li>
                        <li>For NRI account (PIS), 0.5% or ₹200 per executed order for equity (whichever is lower).</li>
                        <li>If the account is in debit balance any order placed will be charged ₹40 per executed order instead of ₹20 per executed order.</li>
                    </ul>
                </div>
                <div className='col-sm-3 col-lg-4'>
                    <h3 style={{color:"	#447bbd"}} className='text-center'>List of Charges</h3>
                </div>
            </div>
        </div>
    );
}

export default Brokerage;