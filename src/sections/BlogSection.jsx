function BlogSection() {
    const blogs = [
        {
            image: "https://dr-abdurrahmanozturk.com/wp-content/uploads/2026/04/WhatsApp-Image-2026-04-13-at-10.22.54-PM-1-1-edited.jpeg",
            title: "Painless Dental Procedures",
            desc: "Modern dental treatments are now more comfortable, safe and patient-friendly than ever before.",
            category: "Dental Care",
        },
        {
            image: "https://artisandentalbellevue.com/wp-content/uploads/why-dentist-does-xrays-dental-checkup.jpg",
            title: "Why Regular Checkups Matter",
            desc: "Routine dental visits help detect problems early and keep your smile healthy for years.",
            category: "Health Tips",
        },
        {
            image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09",
            title: "Teeth Whitening Care",
            desc: "Learn how professional whitening can improve your smile safely and effectively.",
            category: "Smile Care",
        },
        {
            image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe",
            title: "Root Canal Treatment Guide",
            desc: "Root canal treatment helps save infected teeth and prevent further dental problems.",
            category: "Treatment",
        },
    ];

    return (
        <section className="blogSection">
            <div className="blogHeader">
                <h2>
                    News from the <span>World of Dentists</span>
                </h2>
                <p>You don’t have to brush all your teeth...just the ones you plan to keep!</p>
            </div>

            <div className="blogGrid">
                {blogs.map((blog, index) => (
                    <div className="blogCard" key={index}>
                        <div className="blogImageBox">
                            <img src={blog.image} alt={blog.title} />
                            <span className="blogDate">18 Jun 2026</span>
                        </div>

                        <div className="blogContent">
                            <div className="blogMeta">
                                <span>by Expert Dental</span>
                                <span>💬 {index}</span>
                            </div>

                            <h3>{blog.title}</h3>
                            <p>{blog.desc}</p>

                            <div className="blogCategory">
                                {blog.category}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default BlogSection;