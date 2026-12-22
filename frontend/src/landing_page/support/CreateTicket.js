
import React from "react";

function CreateTicket() {
  const ticketData = [
    {
      title: " Account Opening",
      icon: "fa-plus-circle",
      links: [
        "Online Account Opening",
        "Offline Account Opening",
        "Company, Partnership and HUF Account Opening",
        "NRI Account Opening",
        "Charges at Zerodha",
        "Zerodha IDFC FIRST Bank 3-in-1 Account",
        "Getting Started",
      ],
    },
    {
      title: " Your Zerodha Account",
      icon: "fa-user",
      links: [
        "Login Credentials",
        "Account Modification and Segment Addition",
        "DP ID and bank details",
        "Your Profile",
        "Transfer and conversion of shares",
      ],
    },
    {
      title: " Trading",
      icon: "fa-bar-chart",
      links: [
        "Margin/leverage, Product and Order types",
        "Kite Web and Mobile",
        "Trading FAQs",
        "Corporate Actions",
        "Sentinel",
        "Kite API",
        "Pi and other platforms",
        "Stockreports+",
        "GTT",
      ],
    },
    {
      title: " Funds",
      icon: "fa-credit-card",
      links: [
        "Adding Funds",
        "Fund Withdrawal",
        "eMandates",
        "Adding Bank Accounts",
      ],
    },
    {
      title: " Console",
      icon: "fa-pie-chart",
      links: [
        "Reports",
        "Ledger",
        "Portfolio",
        "60 Day Challenge",
        "IPO",
        "Referral Program",
      ],
    },
    {
      title: " Coin",
      icon: "fa-circle-o",
      links: [
        "Understanding Mutual Funds",
        "About Coin",
        "Buying and Selling through Coin",
        "Starting an SIP",
        "Managing your Portfolio",
        "SIP FAQs",
        "Moving to Coin",
        "Government Securities",
      ],
    },
  ];

  return (
    <section className="container-fluid px-5 py-4 text-start">
      <h2 className="fs-3 fw-semibold mb-5">
        To create a ticket, select a relevant topic
      </h2>

      <div className="row">
        {ticketData.map((category, index) => (
          <div className="col-lg-4 col-md-6 col-12 mb-4" key={index}>
            <h3 className="fs-5 fw-medium mb-5">
              <i className={`fa ${category.icon} me-1`}></i>
              {category.title}
            </h3>

            <ul className="ps-4 mb-0 list-unstyled" >
              {category.links.map((link, i) => (
                <li className="mb-1" key={i}>
                  <a
                    href="#"
                    className="text-primary"
                    style={{ fontSize: "18px", textDecoration:"none" }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CreateTicket;
