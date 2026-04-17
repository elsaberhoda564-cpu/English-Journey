/**
 * مدونة رونق التعليمية - JavaScript File
 * يحتوي على: نظام النطق، البحث الذكي، والتحكم في الواجهة
 */

// 1. نظام النطق الصوتي المحسن
function speak(text) {
    if ('speechSynthesis' in window) {
        // إلغاء أي نطق جاري حالياً لتجنب التداخل
        window.speechSynthesis.cancel();
        
        const msg = new SpeechSynthesisUtterance(text);
        msg.lang = 'en-US'; // ضبط اللغة للإنجليزية
        msg.rate = 0.85;    // سرعة هادئة ومناسبة للتعلم
        msg.pitch = 1.1;    // نبرة صوت واضحة
        
        window.speechSynthesis.speak(msg);
    } else {
        console.error("متصفحك لا يدعم خاصية النطق الصوتي.");
    }
}

// 2. التحكم في صفحات العرض (المقدمة والمدونة)
function enterBlog() {
    const welcome = document.getElementById('welcomePage');
    if (welcome) welcome.classList.add('hide-welcome');
    // حفظ حالة الدخول في الجلسة الحالية
    sessionStorage.setItem('entered', 'true');
}

function showWelcome() {
    const welcome = document.getElementById('welcomePage');
    if (welcome) welcome.classList.remove('hide-welcome');
}

// 3. نظام البحث الذكي (محسن ليتجاهل التواريخ والبيانات المكررة)
const searchInput = document.getElementById('blogSearch');
if (searchInput) {
    searchInput.addEventListener('keyup', function(e) {
        const term = e.target.value.toLowerCase().trim();
        const articles = document.querySelectorAll('.blog-post');
        
        articles.forEach(article => {
            // البحث داخل عنوان المقال ومحتواه فقط
            const title = article.querySelector('.post-title').innerText.toLowerCase();
            const content = article.querySelector('.post-content').innerText.toLowerCase();
            
            if (title.includes(term) || content.includes(term)) {
                article.style.display = 'block';
                article.style.animation = 'fadeIn 0.3s ease';
            } else {
                article.style.display = 'none';
            }
        });
    });
}

// 4. تهيئة العناصر التفاعلية عند تحميل الصفحة
window.addEventListener('DOMContentLoaded', () => {
    
    // إنشاء أزرار "أعجبني" في كل مقال
    document.querySelectorAll('.share-section').forEach(section => {
        const btn = document.createElement('button');
        btn.innerHTML = '<i class="far fa-heart"></i> أعجبني';
        btn.className = "like-btn";
        btn.style.cssText = "background:none; border:none; color:#ff6b35; cursor:pointer; padding:10px 0; font-family:inherit; font-size: 0.9rem;";
        
        btn.onclick = function() {
            if (this.innerHTML.includes('far')) {
                this.innerHTML = '<i class="fas fa-heart"></i> تم الإعجاب';
                this.style.color = "#e74c3c"; // تغيير اللون للأحمر عند الإعجاب
            } else {
                this.innerHTML = '<i class="far fa-heart"></i> أعجبني';
                this.style.color = "#ff6b35";
            }
        };
        section.appendChild(btn);
    });

    // إنشاء زر "العودة للأعلى" بشكل ديناميكي
    const topBtn = document.createElement('button');
    topBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    topBtn.setAttribute('title', 'العودة للأعلى');
    topBtn.style.cssText = `
        position: fixed; bottom: 30px; left: 30px; 
        width: 50px; height: 50px; 
        background: #ff6b35; color: white; 
        border: none; border-radius: 50%; 
        cursor: pointer; display: none; 
        z-index: 1000; box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        transition: 0.3s;
    `;
    document.body.appendChild(topBtn);

    // ظهور واختفاء زر العودة للأعلى حسب التمرير
    window.onscroll = () => {
        if (window.scrollY > 500) {
            topBtn.style.display = 'block';
        } else {
            topBtn.style.display = 'none';
        }
    };

    // تنفيذ العودة للسلسة للأعلى
    topBtn.onclick = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // ميزة إضافية: نطق رقم المستوى عند الضغط على الـ Tag الخاص به
    document.querySelectorAll('.post-meta span[style*="color"]').forEach(tag => {
        tag.style.cursor = "help";
        tag.onclick = function() {
            speak("Level " + this.innerText);
        };
    });
});