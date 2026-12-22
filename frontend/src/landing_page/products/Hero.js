import React from 'react';
import {Link} from 'react-router-dom';

function Hero() {
    return (
        <div className='container border-bottom mb-5'>
            <div className='row text-center my-5 p-5'>
                <h1>Technology</h1>
                <h3 className='text-muted mt-3'>Sleek, modern and intutive trading platforms</h3>
                <h4 className='text-muted mb-5'>Check out our <Link to="" style={{textDecoration:"None"}}>investment offerings <i class="fa fa-long-arrow-right" aria-hidden="true"></i></Link>  </h4>
            </div>


        </div>
    );
}

export default Hero;
