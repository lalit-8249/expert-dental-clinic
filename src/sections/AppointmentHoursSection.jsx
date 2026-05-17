function AppointmentHoursSection() {
    return (
        <section className="appointmentHoursSection">
            <div className="workingHoursBox">
                <h2>
                    Working <span>Hours</span>
                </h2>

                <div className="hoursList">
                    <div><strong>Monday :</strong><span>9:00 am – 5:00 pm</span></div>
                    <div><strong>Tuesday :</strong><span>9:00 am – 5:00 pm</span></div>
                    <div><strong>Wednesday :</strong><span>9:00 am – 5:00 pm</span></div>
                    <div><strong>Thursday :</strong><span>9:00 am – 5:00 pm</span></div>
                    <div><strong>Friday :</strong><span>9:00 am – 5:00 pm</span></div>
                    <div><strong>Saturday :</strong><span>Closed</span></div>
                    <div><strong>Sunday :</strong><span>Closed</span></div>
                </div>
            </div>

            <div className="appointmentFormBox">
                <h2>
                    Book an <span>Appointment</span>
                </h2>

                <form className="appointmentMiniForm">
                    <input type="text" placeholder="Name" />
                    <input type="tel" placeholder="Phone Number" />

                    <select>
                        <option>Select Service</option>
                        <option>Teeth Cleaning</option>
                        <option>Root Canal</option>
                        <option>Dental Implant</option>
                        <option>Teeth Whitening</option>
                    </select>

                    <input type="date" />

                    <select>
                        <option>Select Doctor</option>
                        <option>Dr. Expert Dental</option>
                        <option>Dr. Smile Care</option>
                    </select>

                    <label className="termsBox">
                        <input type="checkbox" />
                        I accept all terms and conditions.
                    </label>

                    <button type="submit">
                        Check Availability
                    </button>
                </form>
            </div>
        </section>
    );
}

export default AppointmentHoursSection;