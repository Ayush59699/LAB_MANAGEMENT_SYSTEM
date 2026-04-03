import { Link } from "react-router-dom";

const DashboardCard = ({ title, description, linkText, link }) => {
    return (
        <div className="dashboard-card">
            <h3>{title}</h3>
            <p>{description}</p>
            <Link to={link} className="card-link">
                {linkText}
            </Link>
        </div>
    );
};

export default DashboardCard;
