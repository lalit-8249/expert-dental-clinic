function DoctorCard({doctor}){return <div className="doctorCard"><img src={doctor.image} alt={doctor.name}/><div><h3>{doctor.name}</h3><p className="role">{doctor.role}</p><p>{doctor.text}</p></div></div>}
export default DoctorCard;
