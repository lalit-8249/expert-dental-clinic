function MovingSliderSection() {
    const partners = [
        "Our Partners",
        "In Progress",
        "Dental Care",
        "Smile Design",
        "Root Canal",
        "Dental Implant",
        "Teeth Whitening",
        "Expert Dental",
    ];

    return (
        <section className="partnerSliderSection">
            <div className="partnersHeader">
                <div className="partnersBgIcon">
                    ✚
                </div>
                <h2>
                    Our <span>Partners in Progress</span>
                </h2>

                <p>
                    You are never fully dressed without a smile!
                </p>
            </div>
            <div className="partnerSliderTrack">
                {[...partners, ...partners].map((item, index) => (
                    <div className="partnerSlide" key={index}>
                        <span>{item}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default MovingSliderSection;