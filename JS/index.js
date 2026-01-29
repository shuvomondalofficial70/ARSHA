$('#clint-info .owl-carousel').owlCarousel({
    loop: true,
    autoplay: true,
    autoplayTimeout: 1200,
    margin: 50,
    nav: false, dots: false,
    responsive: {
        0: {
            items: 2
        },
        600: {
            items: 4
        },
        1000: {
            items: 6
        }
    }
});


document.addEventListener("DOMContentLoaded", () => {
    const skillSection = document.querySelector("#skill-section");
    const progressBars = document.querySelectorAll(".progress");

    const observer = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    progressBars.forEach(bar => {
                        bar.classList.add("animate");
                    });
                    observer.unobserve(skillSection); // run once
                }
            });
        },
        {
            threshold: 0.5
        }
    );

    observer.observe(skillSection);
});




$('#testimonials .owl-carousel').owlCarousel({
    loop: true,
    autoplay: true,
    autoplayTimeout: 2000,
    margin: 50,
    nav: false,
    responsive: {
        0: {
            items: 1
        },
        600: {
            items: 1
        },
        1000: {
            items: 1
        }
    }
});

window.addEventListener('scroll', function () {
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 0);
});



const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {

        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");

        portfolioItems.forEach(item => {
            if (filter === "all" || item.classList.contains(filter)) {
                item.classList.remove("hide");
            } else {
                item.classList.add("hide");
            }
        });
    });
});




const miniboxes = document.querySelectorAll(".why-us-minibox");


miniboxes.forEach((minibox) => {
    const headding = minibox.querySelector(".why-us-headding");
    headding.addEventListener("click", () => {
        minibox.classList.toggle("active");
    });
});

const boxes = document.querySelectorAll(".question-minibox");


boxes.forEach((box) => {
    const head = box.querySelector(".question-headding");
    head.addEventListener("click", () => {
        box.classList.toggle("active");
    });
});