import {FaArrowRight} from "react-icons/fa";import {Link} from "react-router-dom";
function ServiceCard({service}){const Icon=service.icon;return <Link to={`/services/${service.id}`} className={`serviceCard ${service.color}`}><Icon className="serviceIcon"/><h3>{service.title}</h3><p>{service.text}</p><span className="circleArrow"><FaArrowRight/></span></Link>}
export default ServiceCard;
