
import React from "react";

function Hero() {
    return (
        <section
            className="container-fluid text-white py-4 mb-4"
            style={{ backgroundColor: "#558dd2" }}
        >
            <div className="container" style={{ maxWidth: "670px" }}>
                <div className="d-flex justify-content-between align-items-center mb-5">
                    <h4 className="fs-2 mb-5 mt-5" style={{ position: "relative", left: "-280px" }}>Support Portal</h4>
                    <a href="#" className="text-white fs-3 mb-5 mt-5" style={{ position: "relative", right: "-280px" }}>
                        Track Tickets
                    </a>
                </div>

                <div className="row">
                    <div
                        className="col-md-6 mb-4"
                        style={{ position: "relative", left: "-280px" }}
                    >
                        <h5 className="fs-3 fw-normal" style={{ width: "189%" }}>
                            Search for an answer or browse help topics to create a ticket
                        </h5>

                        <input
                            type="text"
                            className="form-control p-4 mt-3 fs-5"
                            style={{ width: "189%" }}
                            placeholder="Eg: how do I activate F&O, why is my order getting rejected..."
                        />

                        <div className="d-flex flex-wrap gap-2 mt-2 fs-5 mt-5" style={{ width: "189%" }}>
                            <a href="#" className="text-white small">Track account opening</a>
                            <a href="#" className="text-white small">Track segment activation</a>
                            <a href="#" className="text-white small">Intraday margins</a>
                            <a href="#" className="text-white small">Kite user manual</a>
                        </div>
                    </div>


                    <div className="col-md-6" style={{ position: "relative", right: "-170px" }}>
                        <h4 className="fs-2 fw-normal">Featured</h4>

                        <ol className="fs-4" style={{lineHeight:"2"}}>                            <li className="mb-2">
                                <a
                                    href="#"
                                    className="text-white"
                                    style={{ whiteSpace: "nowrap" }}
                                >
                                    Current Takeovers and Delisting - January, 2024
                                </a>
                            </li>

                            <li>
                                <a
                                    /*eslint-disable-next-line jsx-a11y/anchor-is-valid*/
                                    href="#"
                                    className="text-white"
                                    style={{ whiteSpace: "nowrap" }}
                                >
                                    Latest Intraday leverages - MIS & CO
                                </a>
                            </li>
                        </ol>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Hero;
