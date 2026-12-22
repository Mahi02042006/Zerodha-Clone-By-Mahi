import React from 'react';
function RightSection({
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
                <div className='col-lg-6 col-sm-12 p-5 mt-5'>
                    <h1 className='mt-5'>{productName}</h1>
                    <p className='fs-5'>{productDescription}</p>
                    <div>
                        {/* <a href={tryDemo} style={{ textDecoration: "None" }}>Try Demo <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a> */}
                        <a href={learnMore} style={{textDecoration: "None" }}>Learn More <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    </div>
                    {/* <div className='mt-3'>
                        <a href={googlePlay}><img src="/media/images/googlePlayBadge.svg" /></a>
                        <a href={appStore} style={{ marginLeft: "50px" }}><img src="/media/images/appStoreBadge.svg" /></a>
                    </div> */}
                </div>
                <div className="col-lg-6 col-sm-12">
                    <img src={imageURL} className='' />
                </div>
            </div>
        </div>
    );
}

export default RightSection;