document.addEventListener('DOMContentLoaded', function() {
    
    // =========================================================
    // 1. تأثير الكتابة التفاعلي (Typed Effect)
    // =========================================================

    const typedTextElement = document.getElementById('typed-text');
    const sentences = [
        "Innovative Software Built to Perform",
        "Turning Ideas Into Scalable Software",
        "Where Ideas Become Intelligent Code"
    ];
    let sentenceIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function type() {
        const currentSentence = sentences[sentenceIndex];
        
        if (!isDeleting) {
            // حالة الكتابة: إضافة حرف تلو الآخر
            typedTextElement.textContent = currentSentence.substring(0, charIndex + 1);
            charIndex++;

            if (charIndex === currentSentence.length) {
                isDeleting = true;
                // التوقف مؤقتاً بعد الانتهاء من الكتابة
                setTimeout(() => requestAnimationFrame(type), 1500); 
                return;
            }
            // استدعاء النفس بعد فترة قصيرة
            setTimeout(() => requestAnimationFrame(type), 100);
        } else {
            // حالة المسح: حذف حرف تلو الآخر
            typedTextElement.textContent = currentSentence.substring(0, charIndex - 1);
            charIndex--;

            if (charIndex === 0) {
                isDeleting = false;
                // الانتقال للجملة التالية (الدوران)
                sentenceIndex = (sentenceIndex + 1) % sentences.length; 
                setTimeout(() => requestAnimationFrame(type), 500);
                return;
            }
            setTimeout(() => requestAnimationFrame(type), 50);
        }
    }

    // بدء تأثير الكتابة
    requestAnimationFrame(type);

    // =========================================================
    // 2. إظهار العناصر عند التمرير (Reveal on Scroll)
    // =========================================================

    const cards = document.querySelectorAll('.animate-on-scroll');
    
    function checkVisibility() {
        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            
            // إضافة الفئة 'is-visible' إذا أصبح الجزء العلوي من البطاقة مرئياً داخل النافذة
            // (بإزاحة 100 بكسل للتأثير المبكر)
            if (rect.top < (window.innerHeight - 100)) {
                card.classList.add('is-visible');
            } else {
                // لإعادة إخفائها عند التمرير للأعلى، قم بإلغاء التعليق على السطر التالي
                // card.classList.remove('is-visible'); 
            }
        });
    }

    // ربط الوظيفة بأحداث التمرير وتغيير حجم النافذة
    window.addEventListener('scroll', checkVisibility);
    window.addEventListener('resize', checkVisibility);
    
    // تشغيل الفحص عند تحميل الصفحة لأول مرة
    checkVisibility();

    

});

