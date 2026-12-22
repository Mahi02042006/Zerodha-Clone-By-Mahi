// import React from 'react';
// function LeftSection({
//     imageURL,
//     productName, 
//     productDescription, 
//     tryDemo, 
//     learnMore, 
//     googlePlay, 
//     appStore
// }) {
//     return (
//         <div className='container'>
//             <div className='row'>
//                 <div className="col-lg-6 col-sm-12">
//                     <img src={imageURL} className=''/>
//                 </div>
//                 <div className='col-lg-6 col-sm-12 p-5 mt-5'>
//                     <h1>{productName}</h1>
//                     <p className='fs-5'>{productDescription}</p>
//                     <div>
//                     <a href={tryDemo} style={{textDecoration:"None"}}>Try Demo <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
//                     <a href={learnMore} style={{marginLeft:"50px", textDecoration:"None"}}>Learn More <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
//                     </div>
//                     <div className='mt-3'>
//                     <a href={googlePlay}><img src="/media/images/googlePlayBadge.svg"/></a>
//                     <a href={appStore} style={{marginLeft:"50px"}}><img src="/media/images/appStoreBadge.svg"/></a>
//                 </div>
//                     </div>
//             </div>
//         </div>
//     );
// }

// export default LeftSection;



import React from 'react';

function LeftSection({
    imageURL,
    productName,
    productDescription,
    tryDemo,
    learnMore,
    googlePlay,
    appStore
}) {
    return (
        <div className='container'>
            <div className='row'>
                <div className="col-lg-6 col-sm-12">
                    <img
                        src={imageURL.startsWith('/') ? `${process.env.PUBLIC_URL}${imageURL}` : `${process.env.PUBLIC_URL}/${imageURL}`}
                        alt={productName}
                        className='img-fluid'
                    />
                </div>

                <div className='col-lg-6 col-sm-12 p-5 mt-5'>
                    <h1>{productName}</h1>
                    <p className='fs-5'>{productDescription}</p>

                    <div>
                        <a href={tryDemo} style={{ textDecoration: "none" }}>
                            Try Demo <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
                        </a>

                        <a href={learnMore} style={{ marginLeft: "50px", textDecoration: "none" }}>
                            Learn More <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
                        </a>
                    </div>

                    <div className='mt-3'>
                        <a href={googlePlay}>
                            <img
                                src={`${process.env.PUBLIC_URL}/media/images/googlePlayBadge.svg`}
                                alt="Get it on Google Play"
                                className="img-fluid"
                            />
                        </a>

                        <a href={appStore} style={{ marginLeft: "50px" }}>
                            <img
                                src={`${process.env.PUBLIC_URL}/media/images/appstoreBadge.svg`}
                                alt="Download on the App Store"
                                className="img-fluid"
                            />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LeftSection;
