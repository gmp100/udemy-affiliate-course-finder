// Dummy courses (Replace with Udemy API data later)
const courses = [
    {
        title: "Python for Beginners",
        image: "https://img-c.udemycdn.com/course/240x135/567828_67d0.jpg",
        description: "Learn Python from scratch with hands-on projects.",
        link: "https://www.udemy.com/course/python-for-beginners/?couponCode=YOUR_AFFILIATE_CODE"
    },
    {
        title: "JavaScript Essentials",
        image: "https://img-c.udemycdn.com/course/240x135/851712_fc61_6.jpg",
        description: "Master JavaScript and build interactive websites.",
        link: "https://www.udemy.com/course/javascript-essentials/?couponCode=YOUR_AFFILIATE_CODE"
    },
    {
        title: "Data Science Bootcamp",
        image: "https://img-c.udemycdn.com/course/240x135/1754098_e0df_3.jpg",
        description: "Become a data scientist with this complete guide.",
        link: "https://www.udemy.com/course/data-science-bootcamp/?couponCode=YOUR_AFFILIATE_CODE"
    }
];

const courseList = document.getElementById("course-list");

courses.forEach(course => {
    const card = document.createElement("div");
    card.classList.add("course-card");

    card.innerHTML = `
        <img src="${course.image}" alt="${course.title}">
        <h3>${course.title}</h3>
        <p>${course.description}</p>
        <a href="${course.link}" target="_blank">View Course</a>
    `;

    courseList.appendChild(card);
});
