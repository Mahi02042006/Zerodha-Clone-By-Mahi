import React from "react";
import Navbar from './Navbar';
import Footer from './Footer';
function NotFound() {
  return (
    <>
      <Navbar/>
      <div className="container p-5 mb-5">
      <div className="row text-center">
        <h1 className="mt-5">404 Not Found</h1>
        <p className="fs-4 text-muted">
         Sorry, the page you are looking for does not exist.
        </p>
        <button
          className="p-2 btn btn-primary fs-5 mb-5"
          style={{ width: "20%", margin: "0 auto" }}
          >
          Go Home
        </button>
      </div>
    </div>
    <Footer/>
    </>
  );
}

export default NotFound;