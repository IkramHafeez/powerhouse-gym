export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footerInner">
        {/* Brand */}
        <div className="footerBrand">
          <span className="footerLogo" aria-hidden="true">
            <span className="footerLogoDot" />
          </span>
          <div className="footerBrandText">
            <div className="footerBrandName">PowerHouse Gym</div>
            <div className="footerBrandTag">Train smarter. Get stronger.</div>
          </div>
        </div>

        {/* Links */}
        <nav className="footerLinks" aria-label="Footer Navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#classes">Classes</a>
          <a href="#plans">Plans</a>
          <a href="#contact">Contact</a>
        </nav>

        {/* Copyright */}
        <div className="footerCopy">
          © {year} PowerHouse Gym. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
