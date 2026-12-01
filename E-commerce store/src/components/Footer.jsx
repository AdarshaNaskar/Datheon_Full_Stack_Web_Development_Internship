import { FiArrowUpRight } from "react-icons/fi";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            NEX<span>ORA.</span>
          </a>

          <p>
            Shop beyond ordinary. Discover products that match your style and
            make everyday shopping better.
          </p>
        </div>

        <div className="footer-links">
          <div>
            <h4>EXPLORE</h4>
            <a href="#home">Home</a>
            <a href="#shop">Shop</a>
            <a href="#about">About</a>
          </div>

          <div>
            <h4>FOLLOW US</h4>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram <FiArrowUpRight />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
            >
              Facebook <FiArrowUpRight />
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <FiArrowUpRight />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} NEXORA. All rights reserved.</p>
        <p>DESIGNED FOR THE NEXT GENERATION.</p>
      </div>
    </footer>
  );
}

export default Footer;
