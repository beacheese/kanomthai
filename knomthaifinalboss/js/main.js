let lastScrollY = window.scrollY;
const header = document.querySelector('.main-header');

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    const header = document.querySelector('.main-header'); // ดึงมาอีกรอบเผื่อใช้ fetch

    if (header) {
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            // กำลังเลื่อนลง -> ซ่อน Header
            header.classList.add('header-hide');
        } else {
            // กำลังเลื่อนขึ้น -> แสดง Header
            header.classList.remove('header-hide');
        }
    }
    lastScrollY = currentScrollY;
});

function includeHTML() {
    const isSubPage = window.location.pathname.includes('/pages/') || 
                     window.location.pathname.split('/').length > 2;
    
    const prefix = isSubPage ? '../' : '';

    // load header
    fetch(prefix + 'header.html')
        .then(res => res.text())
        .then(data => document.getElementById('header-placeholder').innerHTML = data);

    // load footer
    fetch(prefix + 'footer.html')
        .then(res => res.text())
        .then(data => document.getElementById('footer-placeholder').innerHTML = data);
}

// run function
document.addEventListener('DOMContentLoaded', includeHTML);