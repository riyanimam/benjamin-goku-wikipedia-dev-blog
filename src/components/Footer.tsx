import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {currentYear} Benjamin Goku Wikipedia. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
