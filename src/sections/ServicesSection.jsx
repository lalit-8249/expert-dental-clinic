import ServiceCard from "../components/ServiceCard";import {services} from "../data/servicesData";
function ServicesSection(){return <section className="section"><div className="centerHead"><span className="eyebrow">Our Services</span><h2>Complete Dental Care Under One Roof</h2><p>Explore some of our most requested dental services.</p></div><div className="servicesGrid">{services.map(s=><ServiceCard service={s} key={s.id}/>)}</div></section>}
export default ServicesSection;
