// Main JavaScript
// Deniz Education Website

// ==========================================
// ⚙️ CONFIGURATION - Update these for production
// ==========================================
const CONFIG = {
    // Web3Forms API Key - Get yours free at https://web3forms.com
    // 1. Go to web3forms.com
    // 2. Enter your email to receive the access key
    // 3. Paste the key below
    WEB3FORMS_KEY: 'ceb90aaf-c146-4586-a6d3-e228793dbf04',

    // Booking feature toggle
    BOOKING_ENABLED: true
};

document.addEventListener('DOMContentLoaded', function () {
    // Mobile menu toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', function () {
            navMenu.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });
    }

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu
                navMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
            }
        });
    });

    // Language toggle with full translation support
    const langBtns = document.querySelectorAll('.lang-btn');
    let currentLang = localStorage.getItem('preferredLanguage') || 'en';

    // Translations
    const translations = {
        en: {
            // Navigation
            'nav-journey': 'My Journey',
            'nav-services': 'Services',
            'nav-about': 'About Me',
            'nav-contact': 'Contact',
            // Hero
            'hero-badge': 'CELTA Certified • Cambridge Assessment',
            'hero-years': 'Years of',
            'hero-excellence': 'Results-Driven English Teaching',
            'hero-title-text': 'Years of<br>Proven English Teaching Experience',
            'hero-subtitle': "Personalised 1-to-1 English and Turkish lessons for children and adults, taught by a CELTA-certified teacher based in London.",
            'hero-highlight-1': 'Primary & Secondary Education',
            'hero-highlight-2': 'Exam Preparation',
            'hero-highlight-3': '1-to-1 Private Tutoring',
            'hero-students': 'Students Taught',
            'hero-satisfaction': 'Satisfaction',
            'btn-start': 'Book a Free 15-Minute Call',
            'btn-experience': 'How I Can Help You',
            // Journey
            'journey-title': 'My Teaching Journey',
            'journey-subtitle': '14+ years of dedication, growth, and countless success stories',
            'journey-now': 'Now',
            'journey-1-title': 'BA in English Language Teaching',
            'journey-1-location': 'Dokuz Eylül University, İzmir',
            'journey-1-desc': 'Graduated with honors, ready to inspire the next generation of learners.',
            'journey-2-title': 'Primary School English Teacher',
            'journey-2-location': 'Ministry of Education, Turkey',
            'journey-2-desc': 'Built strong foundations in young learners. Developed creative teaching methods for children aged 5-11.',
            'journey-2-stat1': "5 years'",
            'journey-stat-exp': 'experience',
            'journey-stat-prefix': 'Taught',
            'journey-stat-students': 'students annually',
            'journey-3-title': 'High School English Teacher',
            'journey-3-location': 'Ministry of Education, Turkey',
            'journey-3-desc': 'Prepared students for university entrance exams. Achieved "Expert Teacher" status with a score of 99/100.',
            'journey-3-stat1': "6 years'",
            'journey-3-stat2': 'Expert Teacher',
            'journey-stat-cert': 'certification',
            'journey-4-title': 'CELTA Certification',
            'journey-4-desc': 'Earned the globally recognised Certificate in Teaching English to Speakers of Other Languages.',
            'journey-5-title': 'Private Tutor & Exam Specialist',
            'journey-5-location': 'London, United Kingdom',
            'journey-5-desc': 'Providing personalised 1-to-1 tutoring in English, Turkish, and 11+ exam preparation. Helping students in the UK achieve their language goals.',
            'journey-5-stat1': 'Online & In-Person',
            'journey-5-stat2': 'All Ages',
            'journey-stat-welcome': 'welcome',
            // Services
            'services-title': 'What I Offer',
            'services-subtitle': 'Personalised learning experiences backed by years of classroom expertise — available in-person, online, or in small groups',
            'service-popular': 'Popular',
            'service-delivery': '✓ In-person, Online & Group Lessons',
            'service-english-title': 'English Lessons',
            'service-english-desc': 'From beginners to advanced — General English, Business English, and conversation practice with a CELTA-certified teacher.',
            'service-english-f1': '✓ All proficiency levels',
            'service-english-f2': '✓ Speaking & Writing focus',
            'service-english-f3': '✓ Cambridge exam prep',
            'service-turkish-title': 'Turkish Lessons',
            'service-turkish-desc': 'Native Turkish speaker offering authentic language instruction for heritage speakers and complete beginners alike.',
            'service-turkish-f1': '✓ Heritage language learners',
            'service-turkish-f2': '✓ Cultural immersion',
            'service-turkish-f3': '✓ Children & Adults',
            'service-11plus-title': '11+ Exam Preparation',
            'service-11plus-desc': 'Comprehensive preparation for UK selective school entrance exams with proven strategies and practice materials.',
            'service-11plus-f1': '✓ Verbal Reasoning',
            'service-11plus-f2': '✓ Non-Verbal Reasoning',
            'service-11plus-f3': '✓ English & Maths',
            'service-ilr-title': 'ILR Language Exams',
            'service-ilr-desc': 'Specialised preparation for Interagency Language Roundtable proficiency tests in English and Turkish.',
            'service-ilr-f1': '✓ Government standards',
            'service-ilr-f2': '✓ All skill areas',
            'service-ilr-f3': '✓ Professional certification',
            // About
            'about-title': 'About Me',
            'about-lead': "I'm Deniz — a passionate language educator who believes every student has the potential to excel.",
            'about-p1': "My journey began in the classrooms of Turkey, where I spent over a decade teaching English to students of all ages. From energetic primary schoolers learning their first English words to ambitious high schoolers preparing for university entrance exams, I've had the privilege of guiding hundreds of students toward their goals.",
            'about-p2': "In 2025, I earned my CELTA certification from Cambridge Assessment and relocated to London to continue my teaching mission. Today, I specialise in private tutoring, offering personalised lessons that adapt to each student's unique learning style and objectives.",
            'about-p3': "I'm based in Richmond, London and offer one-to-one lessons, group sessions, or online classes — whatever works best for you.",
            'about-cta': "Let's Work Together",
            // Booking
            'nav-booking': 'Book Now',
            'booking-title': 'Book a Lesson',
            'booking-subtitle': 'Choose your lesson type and schedule a convenient time',
            'booking-btn': 'Book Now',
            'booking-duration': '1 hour',
            'booking-english-title': 'English Lessons',
            'booking-english-desc': 'General English, Business English, and conversation practice.',
            'booking-turkish-title': 'Turkish Lessons',
            'booking-turkish-desc': 'Native Turkish instruction for heritage speakers and beginners.',
            'booking-11plus-title': '11+ Exam Preparation',
            'booking-11plus-desc': 'Comprehensive preparation for UK selective school entrance exams.',
            'booking-ilr-title': 'ILR Language Exams',
            'booking-ilr-desc': 'Preparation for Interagency Language Roundtable proficiency tests.',
            'booking-info-format': 'In-person, Online & Group Lessons',
            'booking-info-days': 'Monday - Friday',
            'booking-info-hours': '09:00 - 18:00 (UK Time)',
            'booking-info-confirm': 'Confirmation within 24 hours',
            // Contact
            'contact-title': 'Get in Touch',
            'contact-text': 'Ready to start your language learning journey? Book a free 15-minute consultation to discuss your goals.',
            'contact-email': 'Email',
            'contact-whatsapp-desc': 'Quick Response',
            'contact-location': 'Location',
            'contact-location-value': 'London, United Kingdom',
            'contact-form-title': 'Send a Message',
            'form-name': 'Your Name',
            'form-email': 'Email Address',
            'form-interest': "I'm interested in...",
            'form-select': 'Select a service',
            'form-english': 'English Lessons',
            'form-turkish': 'Turkish Lessons',
            'form-11plus': '11+ Exam Preparation',
            'form-ilr': 'ILR Language Exams',
            'form-other': 'Other',
            'form-message': 'Message',
            'form-submit': 'Send Message',
            'form-placeholder': 'Tell me about your learning goals...',
            // Footer
            'footer-tagline': 'Empowering language learners since 2011.',
            'footer-quicklinks': 'Quick Links',
            'footer-11plus': '11+ Exam Prep',
            'footer-ilr': 'ILR Exams',
            'footer-copyright': '© 2025 Deniz Education. All rights reserved.'
        },
        tr: {
            // Navigation
            'nav-journey': 'Yolculuğum',
            'nav-services': 'Hizmetler',
            'nav-about': 'Hakkımda',
            'nav-contact': 'İletişim',
            // Hero
            'hero-badge': 'CELTA Sertifikalı • Cambridge Assessment',
            'hero-years': 'Yıllık',
            'hero-excellence': 'Sonuç Odaklı İngilizce Eğitimi',
            'hero-title-text': 'Yıllık Deneyimle<br>Etkili İngilizce Eğitimi',
            'hero-subtitle': "Çocuklar ve yetişkinler için kişiselleştirilmiş 1'e 1 İngilizce ve Türkçe dersleri. Londra'da CELTA sertifikalı bir öğretmen tarafından verilmektedir.",
            'hero-highlight-1': 'İlkokul & Ortaöğretim',
            'hero-highlight-2': 'Sınav Hazırlığı',
            'hero-highlight-3': 'Birebir Özel Ders',
            'hero-students': 'Öğrenci Eğitildi',
            'hero-satisfaction': 'Memnuniyet',
            'btn-start': 'Ücretsiz 15 Dakikalık Görüşme',
            'btn-experience': 'Nasıl yardımcı olabilirim',
            // Journey
            'journey-title': 'Öğretmenlik Yolculuğum',
            'journey-subtitle': '14+ yıllık özveri, gelişim ve sayısız başarı hikayesi',
            'journey-now': 'Şimdi',
            'journey-1-title': 'İngilizce Öğretmenliği Lisans',
            'journey-1-location': 'Dokuz Eylül Üniversitesi, İzmir',
            'journey-1-desc': 'Onur derecesiyle mezun oldum, gelecek nesil öğrencilere ilham vermeye hazırım.',
            'journey-2-title': 'İlkokul İngilizce Öğretmeni',
            'journey-2-location': 'Milli Eğitim Bakanlığı, Türkiye',
            'journey-2-desc': 'Genç öğrencilerde güçlü temeller oluşturdum. 5-11 yaş çocuklar için yaratıcı öğretim yöntemleri geliştirdim.',
            'journey-2-stat1': '5 yıl',
            'journey-stat-exp': 'deneyim',
            'journey-stat-prefix': 'Yılda',
            'journey-stat-students': 'öğrenci',
            'journey-3-title': 'Lise İngilizce Öğretmeni',
            'journey-3-location': 'Milli Eğitim Bakanlığı, Türkiye',
            'journey-3-desc': 'Öğrencileri üniversite giriş sınavlarına hazırladım. 99/100 puanla "Uzman Öğretmen" statüsü kazandım.',
            'journey-3-stat1': '6 yıl',
            'journey-3-stat2': 'Uzman Öğretmen',
            'journey-stat-cert': 'sertifikası',
            'journey-4-title': 'CELTA Sertifikasyonu',
            'journey-4-desc': 'Dünya çapında tanınan Yabancılara İngilizce Öğretimi Sertifikası (CELTA) kazandım.',
            'journey-5-title': 'Özel Ders & Sınav Uzmanı',
            'journey-5-location': 'Londra, İngiltere',
            'journey-5-desc': "İngilizce, Türkçe ve 11+ sınav hazırlığında kişiselleştirilmiş 1'e 1 özel ders veriyorum. İngiltere'deki öğrencilerin dil hedeflerine ulaşmalarına yardımcı oluyorum.",
            'journey-5-stat1': 'Online & Yüz Yüze',
            'journey-5-stat2': 'Her Yaş',
            'journey-stat-welcome': 'kabul edilir',
            // Services
            'services-title': 'Sunduklarım',
            'services-subtitle': 'Yılların sınıf deneyimiyle desteklenen kişiselleştirilmiş öğrenme deneyimleri — yüz yüze, online veya grup dersleri olarak',
            'service-popular': 'Popüler',
            'service-delivery': '✓ Yüz yüze, Online & Grup Dersler',
            // English Lessons
            'service-english-title': 'İngilizce Dersleri',
            'service-english-desc': 'Başlangıçtan ileri seviyeye — CELTA sertifikalı bir öğretmenle Genel İngilizce, İş İngilizcesi ve konuşma pratiği.',
            'service-english-f1': '✓ Tüm seviyeler',
            'service-english-f2': '✓ Konuşma & Yazma odaklı',
            'service-english-f3': '✓ Cambridge sınav hazırlığı',
            // Turkish Lessons
            'service-turkish-title': 'Türkçe Dersleri',
            'service-turkish-desc': 'Miras dil öğrencileri ve yeni başlayanlar için anadili Türkçe olan bir öğretmenden özgün dil eğitimi.',
            'service-turkish-f1': '✓ Miras dil öğrencileri',
            'service-turkish-f2': '✓ Kültürel içerik',
            'service-turkish-f3': '✓ Çocuklar & Yetişkinler',
            // 11+ Exam
            'service-11plus-title': '11+ Sınav Hazırlığı',
            'service-11plus-desc': 'İngiltere seçici okul giriş sınavları için kanıtlanmış stratejiler ve pratik materyallerle kapsamlı hazırlık.',
            'service-11plus-f1': '✓ Sözel Muhakeme',
            'service-11plus-f2': '✓ Sözel Olmayan Muhakeme',
            'service-11plus-f3': '✓ İngilizce & Matematik',
            // ILR Exams
            'service-ilr-title': 'ILR Dil Sınavları',
            'service-ilr-desc': 'İngilizce ve Türkçe için Interagency Language Roundtable yeterlilik testlerine özel hazırlık.',
            'service-ilr-f1': '✓ Devlet standartları',
            'service-ilr-f2': '✓ Tüm beceri alanları',
            'service-ilr-f3': '✓ Profesyonel sertifikasyon',
            // About
            'about-title': 'Hakkımda',
            'about-lead': "Ben Deniz — her öğrencinin başarılı olma potansiyeline sahip olduğuna inanan tutkulu bir dil eğitimcisiyim.",
            'about-p1': "Yolculuğum Türkiye'deki sınıflarda başladı; burada on yılı aşkın bir süre her yaştan öğrenciye İngilizce öğrettim. İlk İngilizce kelimelerini öğrenen enerjik ilkokul öğrencilerinden üniversite giriş sınavlarına hazırlanan hırslı lise öğrencilerine kadar yüzlerce öğrenciye hedeflerine ulaşmalarında rehberlik etme ayrıcalığına sahip oldum.",
            'about-p2': "2025 yılında Cambridge Assessment'tan CELTA sertifikamı aldım ve öğretmenlik misyonuma devam etmek için Londra'ya taşındım. Bugün özel ders alanında uzmanlaşıyorum ve her öğrencinin benzersiz öğrenme stiline ve hedeflerine uyum sağlayan kişiselleştirilmiş dersler sunuyorum.",
            'about-p3': "Richmond, Londra'da yaşıyorum ve birebir dersler, grup seansları veya online dersler sunuyorum — size en uygun olan hangisiyse.",
            'about-cta': 'Birlikte Çalışalım',
            // Booking
            'nav-booking': 'Randevu Al',
            'booking-title': 'Ders Rezervasyonu',
            'booking-subtitle': 'Ders türünü seçin ve uygun bir zaman planlayın',
            'booking-btn': 'Randevu Al',
            'booking-duration': '1 saat',
            'booking-english-title': 'İngilizce Dersleri',
            'booking-english-desc': 'Genel İngilizce, İş İngilizcesi ve konuşma pratiği.',
            'booking-turkish-title': 'Türkçe Dersleri',
            'booking-turkish-desc': 'Miras dil öğrencileri ve yeni başlayanlar için anadil Türkçe eğitimi.',
            'booking-11plus-title': '11+ Sınav Hazırlığı',
            'booking-11plus-desc': 'İngiltere seçici okul giriş sınavları için kapsamlı hazırlık.',
            'booking-ilr-title': 'ILR Dil Sınavları',
            'booking-ilr-desc': 'Interagency Language Roundtable yeterlilik testlerine hazırlık.',
            'booking-info-format': 'Yüz yüze, Online & Grup Dersler',
            'booking-info-days': 'Pazartesi - Cuma',
            'booking-info-hours': '09:00 - 18:00 (UK Saati)',
            'booking-info-confirm': '24 saat içinde onay',
            // Contact
            'contact-title': 'İletişime Geçin',
            'contact-text': 'Dil öğrenme yolculuğunuza başlamaya hazır mısınız? Hedeflerinizi konuşmak için ücretsiz 15 dakikalık bir danışma randevusu alın.',
            'contact-email': 'E-posta',
            'contact-whatsapp-desc': 'Hızlı Yanıt',
            'contact-location': 'Konum',
            'contact-location-value': 'Londra, İngiltere',
            'contact-form-title': 'Mesaj Gönderin',
            'form-name': 'Adınız',
            'form-email': 'E-posta Adresi',
            'form-interest': 'İlgilendiğim konu...',
            'form-select': 'Bir hizmet seçin',
            'form-english': 'İngilizce Dersleri',
            'form-turkish': 'Türkçe Dersleri',
            'form-11plus': '11+ Sınav Hazırlığı',
            'form-ilr': 'ILR Dil Sınavları',
            'form-other': 'Diğer',
            'form-message': 'Mesaj',
            'form-submit': 'Mesaj Gönder',
            'form-placeholder': 'Öğrenme hedeflerinizi anlatın...',
            // Footer
            'footer-tagline': "2011'den beri dil öğrencilerini güçlendiriyorum.",
            'footer-quicklinks': 'Hızlı Bağlantılar',
            'footer-11plus': '11+ Sınav Hazırlığı',
            'footer-ilr': 'ILR Sınavları',
            'footer-copyright': '© 2025 Deniz Education. Tüm hakları saklıdır.'
        }
    };

    function setLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('preferredLanguage', lang);
        document.documentElement.lang = lang;

        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                // Use innerHTML for translations containing HTML tags like <br>
                el.innerHTML = translations[lang][key];
            }
        });

        // Update placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[lang] && translations[lang][key]) {
                el.placeholder = translations[lang][key];
            }
        });

        // Update active button
        langBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });
    }

    // Initialize language
    setLanguage(currentLang);

    // Language button click handlers
    langBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            const lang = this.dataset.lang;
            if (lang !== currentLang) {
                setLanguage(lang);
            }
        });
    });

    // ==========================================
    // CONTACT FORM - Email Sending (Web3Forms)
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async function (e) {
            e.preventDefault();

            const submitBtn = this.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;

            // Show loading state
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            // Get form data
            const formData = new FormData(this);

            // Add Web3Forms access key (CONFIG: Replace with your key)
            formData.append('access_key', CONFIG.WEB3FORMS_KEY);
            formData.append('subject', 'New Contact from Deniz Education Website');
            formData.append('from_name', 'Deniz Education Website');

            try {
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData
                });

                const result = await response.json();

                if (result.success) {
                    // Show success message
                    this.innerHTML = `
                        <div class="form-success">
                            <div class="form-success-icon">✅</div>
                            <h3>Message Sent!</h3>
                            <p>Thank you for your message. I will get back to you soon.</p>
                        </div>
                    `;
                } else {
                    throw new Error(result.message || 'Something went wrong');
                }
            } catch (error) {
                console.error('Form submission error:', error);
                alert('Sorry, there was an error sending your message. Please try again or contact me directly via email.');
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe timeline items
    document.querySelectorAll('.timeline-item').forEach(item => {
        observer.observe(item);
    });

    // Observe service cards
    document.querySelectorAll('.service-card').forEach(card => {
        observer.observe(card);
    });

    // ==========================================
    // BOOKING SYSTEM (Toggleable Component)
    // ==========================================

    // Hide booking section if disabled
    const bookingSection = document.getElementById('booking');
    if (bookingSection && !CONFIG.BOOKING_ENABLED) {
        bookingSection.style.display = 'none';
    }

    // Booking functionality (only if enabled)
    if (CONFIG.BOOKING_ENABLED) {
        const bookingModal = document.getElementById('bookingModal');
        const closeBookingModal = document.getElementById('closeBookingModal');
        const bookingForm = document.getElementById('bookingForm');
        const lessonTypeInput = document.getElementById('lessonType');
        const modalLessonTitle = document.getElementById('modalLessonTitle');
        const bookingDateInput = document.getElementById('bookingDate');

        // Lesson type mappings
        const lessonTitles = {
            'english': 'Book English Lesson',
            'turkish': 'Book Turkish Lesson',
            '11plus': 'Book 11+ Exam Preparation',
            'ilr': 'Book ILR Language Exam Prep'
        };

        // Open modal when clicking "Book Now" buttons
        document.querySelectorAll('.btn-book').forEach(btn => {
            btn.addEventListener('click', function () {
                const lessonType = this.dataset.lesson;
                lessonTypeInput.value = lessonType;
                modalLessonTitle.textContent = lessonTitles[lessonType] || 'Book a Lesson';
                bookingModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        // Close modal
        function closeModal() {
            bookingModal.classList.remove('active');
            document.body.style.overflow = '';
        }

        if (closeBookingModal) {
            closeBookingModal.addEventListener('click', closeModal);
        }

        // Close on overlay click
        if (bookingModal) {
            bookingModal.addEventListener('click', function (e) {
                if (e.target === this) {
                    closeModal();
                }
            });
        }

        // Close on Escape key
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && bookingModal.classList.contains('active')) {
                closeModal();
            }
        });

        // Set minimum date to today and disable weekends
        if (bookingDateInput) {
            const today = new Date();
            const yyyy = today.getFullYear();
            const mm = String(today.getMonth() + 1).padStart(2, '0');
            const dd = String(today.getDate()).padStart(2, '0');
            bookingDateInput.min = `${yyyy}-${mm}-${dd}`;

            // Validate that selected date is Mon-Fri
            bookingDateInput.addEventListener('change', function () {
                const selectedDate = new Date(this.value);
                const dayOfWeek = selectedDate.getDay();

                if (dayOfWeek === 0 || dayOfWeek === 6) {
                    alert('Please select a weekday (Monday - Friday). Weekend lessons are not available.');
                    this.value = '';
                }
            });
        }

        // Form submission with Web3Forms
        if (bookingForm) {
            bookingForm.addEventListener('submit', async function (e) {
                e.preventDefault();

                const submitBtn = this.querySelector('button[type="submit"]');
                const originalBtnText = submitBtn.textContent;

                // Show loading state
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;

                const formData = new FormData(this);
                const data = Object.fromEntries(formData);

                // Format data for email
                const lessonName = lessonTitles[data.lessonType]?.replace('Book ', '') || data.lessonType;

                // Add Web3Forms data
                formData.append('access_key', CONFIG.WEB3FORMS_KEY);
                formData.append('subject', `New Booking Request: ${lessonName}`);
                formData.append('from_name', 'Deniz Education Booking');

                // Add formatted lesson name
                formData.set('lessonType', lessonName);

                try {
                    const response = await fetch('https://api.web3forms.com/submit', {
                        method: 'POST',
                        body: formData
                    });

                    const result = await response.json();

                    if (result.success) {
                        // Show success message
                        this.innerHTML = `
                            <div class="booking-success active">
                                <div class="booking-success-icon">✅</div>
                                <h3>Request Submitted!</h3>
                                <p>Thank you for your booking request. You will receive a confirmation email within 24 hours.</p>
                                <br>
                                <button type="button" class="btn btn-outline" onclick="location.reload()">Book Another Lesson</button>
                            </div>
                        `;
                    } else {
                        throw new Error(result.message || 'Something went wrong');
                    }
                } catch (error) {
                    console.error('Booking submission error:', error);
                    alert('Sorry, there was an error submitting your booking. Please try again or contact us directly.');
                    submitBtn.textContent = originalBtnText;
                    submitBtn.disabled = false;
                }
            });
        }
    }
});
