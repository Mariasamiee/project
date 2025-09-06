import React from "react";
import Icon from "../icon/icon";

const logos = [
    { img: "./image/6.1.png", className: "footer-logo1" },
    { img: "./image/6.2.png", className: "footer-logo2" },
    { img: "./image/6.3.png", className: "footer-logo3" },
]

function FooterLeft() {
    return (
        <div className="footer-left">
            <h3>عضویت در خبرنامه</h3>
            <div className="footer-email">
                <input type="email" />
                <div className="footer-email-icon1">
                    <Icon name={"footer-icon1"} />
                </div>
                <div className="footer-email-icon2">
                    <Icon name={"footer-icon2"} />
                </div>
            </div>
            <div className="footer-logo">
                {logos.map((logo, index) => (
                    <img key={index} src={logo.img} alt="" className={logo.className} />
                ))}
            </div>
        </div>
    )
}
export default FooterLeft