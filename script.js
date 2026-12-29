
// Load Separate HTML Sections
async function loadSections() {

    const sections = [
        { id: "service-section", file: "service.html" },
        { id: "feature-section", file: "feature.html" },
        { id: "testimonial-section", file: "testimonial.html" },
        { id: "blog-section", file: "blog.html" }
    ];

    for (const section of sections) {

        try {
            const response = await fetch(section.file);

            if (!response.ok) {
                throw new Error("Failed to load " + section.file);
            }

            const html = await response.text();

            document.getElementById(section.id).innerHTML = html;

        } catch (error) {
            console.error(error);
        }
    }

    // Initialize other JavaScript after sections load
    initializeWebsite();
}


// Newsletter Form & Logo Click
function initializeWebsite() {

    // Newsletter Form
    const newsletterForm = document.getElementById("newsletterForm");

    if (newsletterForm) {
        newsletterForm.addEventListener("submit", (event) => {
            event.preventDefault();

            alert("Thank you for subscribing to ClubSphere!");

            newsletterForm.reset();
        });
    }


    // Logo Click - Back to Top
    const logo = document.querySelector(".logo");

    if (logo) {
        logo.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

}


// Start Website
loadSections();
