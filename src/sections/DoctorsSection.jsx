import DoctorCard from "../components/DoctorCard"; import { doctors } from "../data/doctorsData";
function DoctorsSection() { return <section className="section doctorsSection"><div className="centerHead"><span className="eyebrow">Meet The Doctors</span><h2>Experienced Dental Professionals</h2></div><div className="doctorGrid">{doctors.map(d => <DoctorCard doctor={d} key={d.name} />)}</div></section> }
export default DoctorsSection;
