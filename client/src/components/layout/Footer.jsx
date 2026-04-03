import "../../styles/Footer.css";

const Footer = () => {
    return (
        <footer className="footer">
            <p>
                © {new Date().getFullYear()} Smart Lab Utilization System |
                School of Computer Science Engineering & Information Systems
            </p>
            <p>Course: Full Stack Web Development (PAMCA506)</p>
        </footer>
    );
};

export default Footer;
