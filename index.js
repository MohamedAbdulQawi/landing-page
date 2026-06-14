// التلاعب بالعناوين عند التحريك
document.addEventListener('mousemove', (e) => {
    const depth = 20;
    const moveX = (e.pageX - window.innerWidth / 2) / depth;
    const moveY = (e.pageY - window.innerHeight / 2) / depth;

    // تحريك خفيف جداً للنص يعطي إيحاء بالاحترافية
    document.querySelector('.staggered-text').style.transform = 
        `translate3d(${moveX}px, ${moveY}px, 0)`;
});

// تأثير ظهور الكروت عند التمرير بشكل أنيق
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateX(0)";
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.work-card').forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateX(50px)";
    card.style.transition = "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)";
    observer.observe(card);
});

// رسالة سرية في الكونسول للمبرمجين
console.log("%c STOP LOOKING AT THE CODE AND HIRE ME ", "color: #e0ff00; font-size: 20px; font-weight: bold;");