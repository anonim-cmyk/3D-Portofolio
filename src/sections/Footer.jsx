import React from "react";
import { socialImgs } from "../constants";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="flex flex-col justify-center">
          <p>Terms & Conditions</p>
        </div>
        <div className="socials">
          {socialImgs.map((social, index) => (
            <div key={index} className="icon">
              <a href={social.href}>
                <img src={social.imgPath} alt="Icon" />
              </a>
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-center md:text-end">
            © {new Date().getFullYear()} Ilham Syahdan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
