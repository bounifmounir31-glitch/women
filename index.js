// نظام الترجمة متعدد اللغات
const LanguageManager = {
    currentLang: 'ar',
    
    translations: {
        ar: {
            // التنقل
            home: 'الرئيسية',
            products: 'منتجاتنا',
            about: 'من نحن',
            blog: 'النصائح',
            partnership: 'الشراكة',
            contact: 'اتصل بنا',
            
            // الهيرو
            heroTitle: 'جمالك الطبيعي<br><span class="highlight">أمانة نعتز بها</span>',
            heroDesc: 'اكتشفي عالمًا من الجمال الطبيعي مع منتجاتنا المستوحاة من الطبيعة. مزيج مثالي من المكونات الطبيعية والعناية الفائقة لبشرة أكثر صحة وتألقًا.',
            shopNow: 'تسوق الآن',
            learnMore: 'اعرف المزيد',
            happyCustomers: 'عميلة سعيدة',
            naturalProducts: 'منتج طبيعي',
            customerSatisfaction: 'رضا العملاء',
            natural100: 'طبيعي 100%',
            
            // المميزات
            fastShipping: 'شحن سريع',
            fastShippingDesc: 'توصيل سريع لجميع أنحاء المغرب خلال 2-3 أيام',
            qualityGuaranteed: 'جودة مضمونة',
            qualityGuaranteedDesc: 'منتجات طبيعية 100% مع شهادات الجودة',
            instantSupport: 'دعم فوري',
            instantSupportDesc: 'فريق دعم متاح 24/7 لمساعدتك',
            ecoFriendly: 'صديق للبيئة',
            ecoFriendlyDesc: 'عبوات قابلة لإعادة التدوير',
            
            // الفئات
            productCategories: 'فئات المنتجات',
            skincare: 'العناية بالبشرة',
            skincareDesc: 'منتجات طبيعية للعناية اليومية',
            haircare: 'العناية بالشعر',
            haircareDesc: 'علاجات طبيعية لشعر صحي',
            bodycare: 'العناية بالجسم',
            bodycareDesc: 'منتجات ترطيب وتغذية الجسم',
            aromatherapy: 'العطور الطبيعية',
            aromatherapyDesc: 'عطور نقية من الزيوت الأساسية',
            
            // المنتجات
            bestSellers: 'منتجاتنا الأكثر مبيعاً',
            bestSellersDesc: 'اكتشفي أفضل منتجاتنا الطبيعية المدعمة بتجارب العملاء',
            all: 'الكل',
            new: 'منتجات جديدة',
            loadMore: 'عرض المزيد من المنتجات',
            addToCart: 'أضف إلى السلة',
            outOfStock: 'نفذت الكمية',
            
            // الشراكة
            joinFamily: 'انضمي إلى عائلة Women',
            joinFamilyDesc: 'اصبحي شريكة في نجاحنا واكسبي دخلًا إضافيًا mientras تساعدين الآخرين على اكتشاف جمال الطبيعة',
            commission30: 'عمولات تصل إلى 30%',
            freeTraining: 'تدريب وتأهيل مجاني',
            marketingSupport: 'دعم تسويقي مستمر',
            flexibleWork: 'مرونة في العمل',
            joinAsPartner: 'انضمي كشريكة',
            
            // المدونة
            beautyTips: 'نصائح الجمال الطبيعي',
            beautyTipsDesc: 'احدث النصائح والمعلومات عن العناية الطبيعية',
            readMore: 'اقرأ المزيد',
            
            // الاتصال
            contactUs: 'تواصل معنا',
            contactUsDesc: 'نحن هنا لمساعدتك! لا تترددي في التواصل معنا لأي استفسار',
            phone: 'الهاتف',
            email: 'البريد الإلكتروني',
            address: 'العنوان',
            casablanca: 'الدار البيضاء، المغرب',
            fullName: 'الاسم الكامل',
            phoneNumber: 'رقم الهاتف',
            yourMessage: 'رسالتك',
            sendMessage: 'إرسال الرسالة',
            
            // الفوتر
            footerDesc: 'نساعدك في رحلتك نحو الجمال الطبيعي مع منتجات طبيعية 100% مصممة خصيصًا لاحتياجاتك.',
            quickLinks: 'روابط سريعة',
            customerService: 'خدمة العملاء',
            shipping: 'الشحن والتوصيل',
            returns: 'الإرجاع والاستبدال',
            faq: 'الأسئلة الشائعة',
            privacy: 'سياسة الخصوصية',
            terms: 'شروط الاستخدام',
            newsletter: 'النشرة البريدية',
            newsletterDesc: 'اشتركي في نشرتنا البريدية لتصلك أحدث العروض والنصائح',
            subscribe: 'اشتراك',
            developedBy: 'تصميم وتطوير: Bounif Mounir',
            
            // السلة والمصادقة
            shoppingCart: 'سلة التسوق',
            total: 'المجموع',
            checkout: 'إتمام الشراء',
            login: 'تسجيل الدخول',
            register: 'إنشاء حساب',
            password: 'كلمة المرور',
            createAccount: 'إنشاء حساب'
        },
        
        fr: {
            // Navigation
            home: 'Accueil',
            products: 'Nos Produits',
            about: 'À Propos',
            blog: 'Conseils',
            partnership: 'Partenariat',
            contact: 'Contactez-Nous',
            
            // Hero
            heroTitle: 'Votre Beauté Naturelle<br><span class="highlight">Un Trésor que Nous Chérissons</span>',
            heroDesc: 'Découvrez un monde de beauté naturelle avec nos produits inspirés de la nature. Un mélange parfait dingrédients naturels et de soins exceptionnels pour une peau plus saine et radieuse.',
            shopNow: 'Acheter Maintenant',
            learnMore: 'En Savoir Plus',
            happyCustomers: 'Clientes Heureuses',
            naturalProducts: 'Produits Naturels',
            customerSatisfaction: 'Satisfaction Client',
            natural100: '100% Naturel',
            
            // Features
            fastShipping: 'Livraison Rapide',
            fastShippingDesc: 'Livraison express dans tout le Maroc en 2-3 jours',
            qualityGuaranteed: 'Qualité Garantie',
            qualityGuaranteedDesc: 'Produits 100% naturels avec certifications de qualité',
            instantSupport: 'Support Instantané',
            instantSupportDesc: 'Équipe de support disponible 24/7 pour vous aider',
            ecoFriendly: 'Écologique',
            ecoFriendlyDesc: 'Emballages recyclables',
            
            // Categories
            productCategories: 'Catégories de Produits',
            skincare: 'Soins de la Peau',
            skincareDesc: 'Produits naturels pour les soins quotidiens',
            haircare: 'Soins des Cheveux',
            haircareDesc: 'Traitements naturels pour des cheveux sains',
            bodycare: 'Soins du Corps',
            bodycareDesc: 'Produits dhydratation et de nutrition corporelle',
            aromatherapy: 'Parfums Naturels',
            aromatherapyDesc: 'Parfums purs à base dhuiles essentielles',
            
            // Products
            bestSellers: 'Nos Produits les Plus Vendus',
            bestSellersDesc: 'Découvrez nos meilleurs produits naturels soutenus par lexpérience des clientes',
            all: 'Tous',
            new: 'Nouveaux Produits',
            loadMore: 'Voir Plus de Produits',
            addToCart: 'Ajouter au Panier',
            outOfStock: 'Rupture de Stock',
            
            // Partnership
            joinFamily: 'Rejoignez la Famille Women',
            joinFamilyDesc: 'Devenez partenaire de notre succès et gagnez un revenu supplémentaire tout en aidant les autres à découvrir la beauté de la nature',
            commission30: 'Commissions jusquà 30%',
            freeTraining: 'Formation et Qualification Gratuites',
            marketingSupport: 'Soutien Marketing Continu',
            flexibleWork: 'Flexibilité de Travail',
            joinAsPartner: 'Rejoindre en Tant que Partenaire',
            
            // Blog
            beautyTips: 'Conseils de Beauté Naturelle',
            beautyTipsDesc: 'Les derniers conseils et informations sur les soins naturels',
            readMore: 'Lire la Suite',
            
            // Contact
            contactUs: 'Contactez-Nous',
            contactUsDesc: 'Nous sommes là pour vous aider! N\'hésitez pas à nous contacter pour toute question',
            phone: 'Téléphone',
            email: 'E-mail',
            address: 'Adresse',
            casablanca: 'Casablanca, Maroc',
            fullName: 'Nom Complet',
            phoneNumber: 'Numéro de Téléphone',
            yourMessage: 'Votre Message',
            sendMessage: 'Envoyer le Message',
            
            // Footer
            footerDesc: 'Nous vous accompagnons dans votre voyage vers la beauté naturelle avec des produits 100% naturels spécialement conçus pour vos besoins.',
            quickLinks: 'Liens Rapides',
            customerService: 'Service Client',
            shipping: 'Livraison et Expédition',
            returns: 'Retours et Échanges',
            faq: 'FAQ',
            privacy: 'Politique de Confidentialité',
            terms: 'Conditions d\'Utilisation',
            newsletter: 'Newsletter',
            newsletterDesc: 'Abonnez-vous à notre newsletter pour recevoir les dernières offres et conseils',
            subscribe: 'S\'abonner',
            developedBy: 'Conçu et Développé par: Bounif Mounir',
            
            // Cart & Auth
            shoppingCart: 'Panier d\'Achat',
            total: 'Total',
            checkout: 'Finaliser la Commande',
            login: 'Connexion',
            register: 'Créer un Compte',
            password: 'Mot de Passe',
            createAccount: 'Créer un Compte'
        },
        
        en: {
            // Navigation
            home: 'Home',
            products: 'Our Products',
            about: 'About Us',
            blog: 'Tips',
            partnership: 'Partnership',
            contact: 'Contact Us',
            
            // Hero
            heroTitle: 'Your Natural Beauty<br><span class="highlight">A Treasure We Cherish</span>',
            heroDesc: 'Discover a world of natural beauty with our nature-inspired products. A perfect blend of natural ingredients and exceptional care for healthier, more radiant skin.',
            shopNow: 'Shop Now',
            learnMore: 'Learn More',
            happyCustomers: 'Happy Customers',
            naturalProducts: 'Natural Products',
            customerSatisfaction: 'Customer Satisfaction',
            natural100: '100% Natural',
            
            // Features
            fastShipping: 'Fast Shipping',
            fastShippingDesc: 'Express delivery throughout Morocco in 2-3 days',
            qualityGuaranteed: 'Quality Guaranteed',
            qualityGuaranteedDesc: '100% natural products with quality certifications',
            instantSupport: 'Instant Support',
            instantSupportDesc: 'Support team available 24/7 to help you',
            ecoFriendly: 'Eco-Friendly',
            ecoFriendlyDesc: 'Recyclable packaging',
            
            // Categories
            productCategories: 'Product Categories',
            skincare: 'Skincare',
            skincareDesc: 'Natural products for daily care',
            haircare: 'Haircare',
            haircareDesc: 'Natural treatments for healthy hair',
            bodycare: 'Bodycare',
            bodycareDesc: 'Body hydration and nutrition products',
            aromatherapy: 'Natural Perfumes',
            aromatherapyDesc: 'Pure perfumes from essential oils',
            
            // Products
            bestSellers: 'Our Best Sellers',
            bestSellersDesc: 'Discover our best natural products backed by customer experiences',
            all: 'All',
            new: 'New Products',
            loadMore: 'Load More Products',
            addToCart: 'Add to Cart',
            outOfStock: 'Out of Stock',
            
            // Partnership
            joinFamily: 'Join the Women Family',
            joinFamilyDesc: 'Become a partner in our success and earn additional income while helping others discover the beauty of nature',
            commission30: 'Commissions up to 30%',
            freeTraining: 'Free Training & Qualification',
            marketingSupport: 'Continuous Marketing Support',
            flexibleWork: 'Work Flexibility',
            joinAsPartner: 'Join as Partner',
            
            // Blog
            beautyTips: 'Natural Beauty Tips',
            beautyTipsDesc: 'Latest tips and information about natural care',
            readMore: 'Read More',
            
            // Contact
            contactUs: 'Contact Us',
            contactUsDesc: 'We are here to help! Feel free to contact us for any inquiries',
            phone: 'Phone',
            email: 'Email',
            address: 'Address',
            casablanca: 'Casablanca, Morocco',
            fullName: 'Full Name',
            phoneNumber: 'Phone Number',
            yourMessage: 'Your Message',
            sendMessage: 'Send Message',
            
            // Footer
            footerDesc: 'We assist you in your journey towards natural beauty with 100% natural products specially designed for your needs.',
            quickLinks: 'Quick Links',
            customerService: 'Customer Service',
            shipping: 'Shipping & Delivery',
            returns: 'Returns & Exchanges',
            faq: 'FAQ',
            privacy: 'Privacy Policy',
            terms: 'Terms of Use',
            newsletter: 'Newsletter',
            newsletterDesc: 'Subscribe to our newsletter to receive the latest offers and tips',
            subscribe: 'Subscribe',
            developedBy: 'Designed & Developed by: Bounif Mounir',
            
            // Cart & Auth
            shoppingCart: 'Shopping Cart',
            total: 'Total',
            checkout: 'Checkout',
            login: 'Login',
            register: 'Create Account',
            password: 'Password',
            createAccount: 'Create Account'
        }
    },

    init: function() {
        this.setupEventListeners();
        this.loadLanguage();
        console.log('🌍 Language Manager Initialized');
    },

    setupEventListeners: function() {
        // مستمعي أحداث أزرار اللغة
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const lang = e.target.dataset.lang;
                this.switchLanguage(lang);
            });
        });
    },

    switchLanguage: function(lang) {
        if (this.translations[lang]) {
            this.currentLang = lang;
            
            // تحديث الأزرار النشطة
            document.querySelectorAll('.lang-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.lang === lang);
            });
            
            // تحديث النصوص
            this.updateTexts();
            
            // تحديث اتجاه الصفحة
            this.updateDirection(lang);
            
            // حفظ التفضيل
            localStorage.setItem('women_preferred_language', lang);
            
            console.log(`🌐 Language switched to: ${lang}`);
        }
    },

    updateTexts: function() {
        const translations = this.translations[this.currentLang];
        
        // تحديث النصوص العادية
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[key]) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translations[key];
                } else {
                    element.innerHTML = translations[key];
                }
            }
        });
        
        // تحديث النصوص في العناصر الخاصة
        this.updateSpecialElements(translations);
    },

    updateSpecialElements: function(translations) {
        // تحديث عنوان الهيرو (يحتوي على HTML)
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle && translations.heroTitle) {
            heroTitle.innerHTML = translations.heroTitle;
        }
        
        // تحديث النصوص في السلة
        this.updateCartTexts(translations);
        
        // تحديث النصوص في المنتجات
        this.updateProductsTexts(translations);
    },

    updateCartTexts: function(translations) {
        const cartTitle = document.querySelector('.cart-header h3');
        if (cartTitle && translations.shoppingCart) {
            cartTitle.textContent = translations.shoppingCart;
        }
        
        const cartTotal = document.querySelector('.cart-total span:first-child');
        if (cartTotal && translations.total) {
            cartTotal.textContent = translations.total;
        }
        
        const checkoutBtn = document.querySelector('.cart-footer .btn');
        if (checkoutBtn && translations.checkout) {
            checkoutBtn.textContent = translations.checkout;
        }
        
        const emptyCart = document.querySelector('.empty-cart');
        if (emptyCart) {
            const p = emptyCart.querySelector('p');
            const btn = emptyCart.querySelector('.btn');
            if (p) p.textContent = translations.shoppingCart ? 'سلة التسوق فارغة' : 'Shopping cart is empty';
            if (btn && translations.products) btn.textContent = translations.products;
        }
    },

    updateProductsTexts: function(translations) {
        // تحديث أزرار إضافة إلى السلة
        document.querySelectorAll('.add-to-cart').forEach(btn => {
            if (translations.addToCart) {
                if (!btn.disabled) {
                    btn.textContent = translations.addToCart;
                } else {
                    btn.textContent = translations.outOfStock;
                }
            }
        });
    },

    updateDirection: function(lang) {
        const html = document.documentElement;
        const body = document.body;
        
        if (lang === 'ar') {
            html.setAttribute('dir', 'rtl');
            html.setAttribute('lang', 'ar');
            body.classList.add('rtl');
            body.classList.remove('ltr');
        } else {
            html.setAttribute('dir', 'ltr');
            html.setAttribute('lang', lang);
            body.classList.add('ltr');
            body.classList.remove('rtl');
        }
    },

    loadLanguage: function() {
        const savedLang = localStorage.getItem('women_preferred_language') || 'ar';
        this.switchLanguage(savedLang);
    }
};

// التهيئة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    LanguageManager.init();
}); // بيانات التطبيق
const WomenApp = {
    // بيانات المنتجات (محدثة لمنتجات تشبه Arvea Nature)
    products: [
        {
            id: 1,
            name: {
                ar: "سيروم فيتامين سي النقي",
                fr: "Sérum Pur à la Vitamine C",
                en: "Pure Vitamin C Serum"
            },
            description: {
                ar: "سيروم قوي بمضادات الأكسدة يحارب علامات الشيخوخة ويوحد لون البشرة",
                fr: "Sérum antioxydant puissant qui combat les signes de vieillissement et unifie le teint",
                en: "Powerful antioxidant serum that fights aging signs and evens skin tone"
            },
            price: 45,
            originalPrice: 55,
            category: "skincare",
            image: "https://images.unsplash.com/photo-1556228578-1cf44a0ee61c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
            badge: "الأكثر مبيعاً",
            ingredients: ["فيتامين سي", "حمض الهيالورونيك", "فيتامين إي"],
            benefits: ["مكافحة الشيخوخة", "توهج البشرة", "توحيد اللون"],
            inStock: true,
            isNew: false
        },
        {
            id: 2,
            name: {
                ar: "زيت الأرغان المغربي",
                fr: "Huile d'Argan Marocaine",
                en: "Moroccan Argan Oil"
            },
            description: {
                ar: "زيت طبيعي 100% للشعر والبشرة غني بمضادات الأكسدة والأحماض الدهنية",
                fr: "Huile 100% naturelle pour les cheveux et la peau, riche en antioxydants et acides gras",
                en: "100% natural oil for hair and skin, rich in antioxidants and fatty acids"
            },
            price: 35,
            originalPrice: 42,
            category: "skincare",
            image: "https://images.unsplash.com/photo-1600857062240-98e0cb5ee7cf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
            badge: "جديد",
            ingredients: ["زيت الأرغان النقي", "فيتامين إي", "أوميغا 6"],
            benefits: ["ترطيب عميق", "تغذية الشعر", "نعومة فائقة"],
            inStock: true,
            isNew: true
        },
        {
            id: 3,
            name: {
                ar: "مصل النياسيناميد",
                fr: "Sérum Niacinamide",
                en: "Niacinamide Serum"
            },
            description: {
                ar: "مصل سحري للبشرة الدهنية والعادية يساعد في تقليل المسام والهالات",
                fr: "Sérum magique pour les peaux grasses et normales, aide à réduire les pores et les cernes",
                en: "Magical serum for oily and normal skin, helps reduce pores and dark circles"
            },
            price: 38,
            originalPrice: 45,
            category: "skincare",
            image: "https://images.unsplash.com/photo-1570194065650-2f276e67d2db?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
            badge: "محدود",
            ingredients: ["نياسيناميد", "زنك", "خلاصة الشاي الأخضر"],
            benefits: ["تنقية المسام", "تقليل اللمعان", "تخفيف الهالات"],
            inStock: true,
            isNew: false
        },
        {
            id: 4,
            name: {
                ar: "غسول الوجه بالصبار",
                fr: "Nettoyant Visage à l'Aloe Vera",
                en: "Aloe Vera Face Wash"
            },
            description: {
                ar: "غسول لطيف ينظف ويرطب البشرة دون تجفيفها، مناسب لجميع أنواع البشرة",
                fr: "Nettoyant doux qui nettoie et hydrate la peau sans la dessécher, adapté à tous les types de peau",
                en: "Gentle cleanser that cleans and moisturizes skin without drying, suitable for all skin types"
            },
            price: 22,
            originalPrice: 28,
            category: "skincare",
            image: "https://images.unsplash.com/photo-1556228577-7e1d2f5db4aa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
            badge: "لطيف",
            ingredients: ["صبار", "بابونج", "لافندر"],
            benefits: ["تنظيف عميق", "ترطيب فوري", "لطيف على البشرة"],
            inStock: true,
            isNew: true
        },
        {
            id: 5,
            name: {
                ar: "كريم العين بالكافيين",
                fr: "Crème Contour des Yeux à la Caféine",
                en: "Caffeine Eye Cream"
            },
            description: {
                ar: "كريم فعال لتخفيف الهالات السوداء وانتفاخات العين، يمنحك نظرة منتعشة",
                fr: "Crème efficace pour réduire les cernes et les poches sous les yeux, vous donne un regard rafraîchi",
                en: "Effective cream to reduce dark circles and eye bags, gives you a refreshed look"
            },
            price: 32,
            originalPrice: 40,
            category: "skincare",
            image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
            badge: "منعش",
            ingredients: ["كافيين", "فيتامين ك", "ببتيدات"],
            benefits: ["تخفيف الهالات", "تقليل الانتفاخ", "انتعاش فوري"],
            inStock: true,
            isNew: false
        },
        {
            id: 6,
            name: {
                ar: "زيت الشعر بالجوجوبا",
                fr: "Huile Capillaire au Jojoba",
                en: "Jojoba Hair Oil"
            },
            description: {
                ar: "زيت خفيف الوزن يغذي الشعر ويحميه من التلف، مناسب للشعر الجاف والمجعد",
                fr: "Huile légère qui nourrit les cheveux et les protège des dommages, adaptée aux cheveux secs et frisés",
                en: "Lightweight oil that nourishes hair and protects from damage, suitable for dry and curly hair"
            },
            price: 28,
            originalPrice: 35,
            category: "haircare",
            image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
            badge: "مغذي",
            ingredients: ["زيت الجوجوبا", "أرجان", "لوز حلو"],
            benefits: ["تغذية عميقة", "حماية من الحرارة", "لمعان طبيعي"],
            inStock: true,
            isNew: true
        },
        {
            id: 7,
            name: {
                ar: "ماسك الطين المغربي",
                fr: "Masque d'Argile Marocain",
                en: "Moroccan Clay Mask"
            },
            description: {
                ar: "ماسك طيني طبيعي ينقي المسام ويزيل الشوائب، يمنحك بشرة نقية ومشرقة",
                fr: "Masque d'argile naturel qui purifie les pores et élimine les impuretés, vous donne une peau pure et radieuse",
                en: "Natural clay mask that purifies pores and removes impurities, gives you pure and radiant skin"
            },
            price: 25,
            originalPrice: 32,
            category: "skincare",
            image: "https://images.unsplash.com/photo-1556228579-3e7db716dcb4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
            badge: "تنقية",
            ingredients: ["طين مغربي", "نعناع", "زيت شجرة الشاي"],
            benefits: ["تنقية المسام", "إزالة الشوائب", "توهج طبيعي"],
            inStock: true,
            isNew: false
        },
        {
            id: 8,
            name: {
                ar: "مرطب الجسم باللافندر",
                fr: "Lotion Corporelle à la Lavande",
                en: "Lavender Body Lotion"
            },
            description: {
                ar: "مرطب غني يرطب ويغذي البشرة برائحة اللافندر المهدئة، يمتص بسرعة",
                fr: "Lotion riche qui hydrate et nourrit la peau avec un parfum apaisant de lavande, absorption rapide",
                en: "Rich lotion that moisturizes and nourishes skin with soothing lavender scent, fast absorption"
            },
            price: 30,
            originalPrice: 38,
            category: "bodycare",
            image: "https://images.unsplash.com/photo-1556228453-2aeb66c9a529?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
            badge: "مهدئ",
            ingredients: ["لافندر", "زبدة الشيا", "فيتامين إي"],
            benefits: ["ترطيب عميق", "رائحة منعشة", "استرخاء تام"],
            inStock: true,
            isNew: true
        }
    ],

    // بيانات المدونة (محدثة بمقالات حقيقية)
    blogPosts: [
        {
            id: 1,
            title: {
                ar: "أسرار العناية بالبشرة في الصيف",
                fr: "Secrets des Soins de la Peau en Été",
                en: "Summer Skincare Secrets"
            },
            excerpt: {
                ar: "تعرفي على أفضل النصائح للعناية ببشرتك خلال فصل الصيف وحمايتها من أشعة الشمس والجفاف. اكتشفي منتجاتنا الطبيعية التي تحافظ على نضارة بشرتك طوال الصيف.",
                fr: "Découvrez les meilleurs conseils pour prendre soin de votre peau pendant l'été et la protéger du soleil et de la déshydratation. Découvrez nos produits naturels qui maintiennent la fraîcheur de votre peau tout l'été.",
                en: "Discover the best tips for caring for your skin during summer and protecting it from sun and dehydration. Explore our natural products that keep your skin fresh all summer long."
            },
            image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
            date: "2024-06-15",
            category: {
                ar: "العناية بالبشرة",
                fr: "Soins de la Peau",
                en: "Skincare"
            }
        },
        {
            id: 2,
            title: {
                ar: "فوائد زيت الأرغان للشعر والبشرة",
                fr: "Bienfaits de l'Huile d'Argan pour les Cheveux et la Peau",
                en: "Benefits of Argan Oil for Hair and Skin"
            },
            excerpt: {
                ar: "اكتشفي الفوائد المذهلة لزيت الأرغان المغربي وكيف يمكن أن يغير من جمالك الطبيعي. من ترطيب البشرة إلى تغذية الشعر، زيت الأرغان هو كنز طبيعي.",
                fr: "Découvrez les avantages incroyables de l'huile d'argan marocaine et comment elle peut transformer votre beauté naturelle. De l'hydratation de la peau à la nutrition des cheveux, l'huile d'argan est un trésor naturel.",
                en: "Discover the amazing benefits of Moroccan argan oil and how it can transform your natural beauty. From skin hydration to hair nutrition, argan oil is a natural treasure."
            },
            image: "https://images.unsplash.com/photo-1600857062240-98e0cb5ee7cf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
            date: "2024-06-10",
            category: {
                ar: "المكونات الطبيعية",
                fr: "Ingrédients Naturels",
                en: "Natural Ingredients"
            }
        },
        {
            id: 3,
            title: {
                ar: "روتين العناية الليلية للبشرة",
                fr: "Routine de Soins Nocturne pour la Peau",
                en: "Nighttime Skincare Routine"
            },
            excerpt: {
                ar: "خطوات بسيطة لروتين عناية ليلي يضمن لك بشرة مشرقة وصحية كل صباح. تعلمي كيفية استخدام منتجاتنا الطبيعية لتحقيق أقصى استفادة من ساعات النوم.",
                fr: "Des étapes simples pour une routine de soins nocturne qui vous garantit une peau radieuse et saine chaque matin. Apprenez à utiliser nos produits naturels pour tirer le meilleur parti des heures de sommeil.",
                en: "Simple steps for a nighttime care routine that guarantees you radiant and healthy skin every morning. Learn how to use our natural products to make the most of sleep hours."
            },
            image: "https://images.unsplash.com/photo-1556228578-1cf44a0ee61c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
            date: "2024-06-05",
            category: {
                ar: "الروتين اليومي",
                fr: "Routine Quotidienne",
                en: "Daily Routine"
            }
        }
    ],

    // سلة التسوق
    cart: [],
    
    // التهيئة
    init: function() {
        this.setupEventListeners();
        this.loadProducts();
        this.loadBlogPosts();
        this.updateCartCount();
        this.setupScrollAnimations();
        this.updateContactInfo();
        console.log('🚀 Women App Initialized successfully!');
    },

    // تحديث معلومات الاتصال
    updateContactInfo: function() {
        // تحديث رقم الهاتف
        const phoneElements = document.querySelectorAll('.nav-contact span:first-child, .contact-method:nth-child(1) p');
        phoneElements.forEach(el => {
            if (el.textContent.includes('+212')) {
                el.textContent = el.textContent.replace('+212 123 456 789', '+212 793267572');
            }
        });

        // تحديث البريد الإلكتروني
        const emailElements = document.querySelectorAll('.nav-contact span:nth-child(2), .contact-method:nth-child(2) p');
        emailElements.forEach(el => {
            if (el.textContent.includes('info@women.ma')) {
                el.textContent = el.textContent.replace('info@women.ma', 'bounifmounir31@gmail.com');
            }
        });
    },

    // إعداد مستمعي الأحداث
    setupEventListeners: function() {
        // البحث
        document.getElementById('searchBtn').addEventListener('click', () => this.toggleSearch());
        document.getElementById('searchClose').addEventListener('click', () => this.toggleSearch());
        
        // القائمة الجانبية للجوال
        document.getElementById('menuToggle').addEventListener('click', () => this.toggleMobileMenu());
        document.getElementById('menuClose').addEventListener('click', () => this.toggleMobileMenu());
        
        // السلة
        document.getElementById('cartBtn').addEventListener('click', () => this.toggleCart());
        document.getElementById('cartClose').addEventListener('click', () => this.toggleCart());
        
        // المصادقة
        document.getElementById('userBtn').addEventListener('click', () => this.toggleAuthModal());
        document.getElementById('authClose').addEventListener('click', () => this.toggleAuthModal());
        
        // الأزرار الرئيسية
        document.getElementById('shopNowBtn').addEventListener('click', () => this.scrollToSection('products'));
        document.getElementById('learnMoreBtn').addEventListener('click', () => this.scrollToSection('about'));
        document.getElementById('joinPartnershipBtn').addEventListener('click', () => this.showPartnershipForm());
        
        // فلاتر المنتجات
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.filterProducts(e.target.dataset.filter));
        });
        
        // علامات التبويب المصادقة
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.addEventListener('click', (e) => this.switchAuthTab(e.target.dataset.tab));
        });
        
        // النماذج
        document.getElementById('contactForm').addEventListener('submit', (e) => this.handleContactForm(e));
        document.getElementById('loginForm').addEventListener('submit', (e) => this.handleLoginForm(e));
        document.getElementById('registerForm').addEventListener('submit', (e) => this.handleRegisterForm(e));
        
        // النشرة البريدية
        document.querySelector('.newsletter-form').addEventListener('submit', (e) => this.handleNewsletter(e));
        
        // زر تحميل المزيد
        document.getElementById('loadMoreBtn').addEventListener('click', () => this.loadMoreProducts());
        
        // النقر خارج النوافذ المنبثقة
        document.getElementById('overlay').addEventListener('click', () => this.closeAllModals());
        
        // التنقل النشط
        this.setupActiveNavigation();

        // النقر على بطاقات الفئات
        document.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const category = card.dataset.category;
                this.filterProducts(category);
                this.scrollToSection('products');
            });
        });
    },

    // تحميل المنتجات
    loadProducts: function(filter = 'all') {
        const grid = document.getElementById('productsGrid');
        if (!grid) return;

        let filteredProducts = this.products;
        
        if (filter !== 'all') {
            if (filter === 'new') {
                filteredProducts = this.products.filter(product => product.isNew);
            } else {
                filteredProducts = this.products.filter(product => product.category === filter);
            }
        }

        const currentLang = LanguageManager.currentLang;

        grid.innerHTML = filteredProducts.map(product => {
            const name = product.name[currentLang] || product.name.ar;
            const description = product.description[currentLang] || product.description.ar;
            const addToCartText = LanguageManager.translations[currentLang]?.addToCart || 'أضف إلى السلة';
            const outOfStockText = LanguageManager.translations[currentLang]?.outOfStock || 'نفذت الكمية';

            return `
                <div class="product-card" data-product-id="${product.id}">
                    <div class="product-image">
                        ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
                        <img src="${product.image}" alt="${name}" onerror="this.src='https://images.unsplash.com/photo-1556228578-1cf44a0ee61c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'">
                        ${!product.inStock ? '<div class="product-badge out-of-stock">' + outOfStockText + '</div>' : ''}
                    </div>
                    <div class="product-content">
                        <h3 class="product-title">${name}</h3>
                        <p class="product-description">${description}</p>
                        
                        <div class="product-ingredients">
                            ${product.ingredients.slice(0, 3).map(ing => 
                                `<span class="ingredient-tag">${ing}</span>`
                            ).join('')}
                        </div>
                        
                        <div class="product-price-section">
                            ${product.originalPrice ? `
                                <span class="original-price">${product.originalPrice} DH</span>
                            ` : ''}
                            <span class="product-price">${product.price} DH</span>
                        </div>
                        
                        <div class="product-actions">
                            <button class="product-button add-to-cart" 
                                    ${!product.inStock ? 'disabled' : ''}
                                    onclick="WomenApp.addToCart(${product.id})">
                                ${!product.inStock ? outOfStockText : addToCartText}
                            </button>
                            <button class="icon-btn wishlist-btn" onclick="WomenApp.toggleWishlist(${product.id})">
                                <i class="far fa-heart"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        // تحديث الفلاتر النشطة
        this.updateActiveFilter(filter);
    },

    // تحميل المزيد من المنتجات
    loadMoreProducts: function() {
        const btn = document.getElementById('loadMoreBtn');
        const currentLang = LanguageManager.currentLang;
        const loadingText = LanguageManager.translations[currentLang]?.loadMore || 'عرض المزيد من المنتجات';
        
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري التحميل...';
        btn.disabled = true;
        
        setTimeout(() => {
            this.showNotification('تم تحميل المزيد من المنتجات بنجاح!', 'success');
            btn.innerHTML = loadingText + ' <i class="fas fa-arrow-down"></i>';
            btn.disabled = false;
        }, 1500);
    },

    // تصفية المنتجات
    filterProducts: function(filter) {
        this.loadProducts(filter);
        this.showNotification(`تم تصفية المنتجات: ${this.getFilterName(filter)}`, 'info');
    },

    // الحصول على اسم الفلتر
    getFilterName: function(filter) {
        const currentLang = LanguageManager.currentLang;
        const names = {
            'all': LanguageManager.translations[currentLang]?.all || 'جميع المنتجات',
            'skincare': LanguageManager.translations[currentLang]?.skincare || 'العناية بالبشرة',
            'haircare': LanguageManager.translations[currentLang]?.haircare || 'العناية بالشعر',
            'bodycare': LanguageManager.translations[currentLang]?.bodycare || 'العناية بالجسم',
            'new': LanguageManager.translations[currentLang]?.new || 'منتجات جديدة'
        };
        return names[filter] || filter;
    },

    // تحديث الفلتر النشط
    updateActiveFilter: function(activeFilter) {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === activeFilter);
        });
    },

    // تحميل مقالات المدونة
    loadBlogPosts: function() {
        const grid = document.getElementById('blogGrid');
        if (!grid) return;

        const currentLang = LanguageManager.currentLang;

        grid.innerHTML = this.blogPosts.map(post => {
            const title = post.title[currentLang] || post.title.ar;
            const excerpt = post.excerpt[currentLang] || post.excerpt.ar;
            const category = post.category[currentLang] || post.category.ar;
            const readMoreText = LanguageManager.translations[currentLang]?.readMore || 'اقرأ المزيد';

            return `
                <div class="blog-card">
                    <div class="blog-image">
                        <img src="${post.image}" alt="${title}">
                        <div class="blog-category">${category}</div>
                    </div>
                    <div class="blog-content">
                        <h3 class="blog-title">${title}</h3>
                        <p class="blog-excerpt">${excerpt}</p>
                        <div class="blog-meta">
                            <span class="blog-date">
                                <i class="far fa-calendar"></i>
                                ${new Date(post.date).toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : currentLang === 'fr' ? 'fr-FR' : 'en-US')}
                            </span>
                            <a href="#" class="read-more">${readMoreText} <i class="fas fa-arrow-left"></i></a>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    },

    // إدارة سلة التسوق
    addToCart: function(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product || !product.inStock) return;

        const existingItem = this.cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                ...product,
                quantity: 1,
                cartId: Date.now()
            });
        }

        this.updateCartDisplay();
        this.updateCartCount();
        
        const currentLang = LanguageManager.currentLang;
        const productName = product.name[currentLang] || product.name.ar;
        this.showNotification(`${productName} ${LanguageManager.translations[currentLang]?.addToCart || 'تم إضافة إلى السلة'}`, 'success');
        
        this.animateAddToCart(productId);
    },

    // إزالة من السلة
    removeFromCart: function(cartId) {
        this.cart = this.cart.filter(item => item.cartId !== cartId);
        this.updateCartDisplay();
        this.updateCartCount();
        this.showNotification('تم إزالة المنتج من السلة', 'info');
    },

    // تحديث كمية المنتج
    updateQuantity: function(cartId, change) {
        const item = this.cart.find(item => item.cartId === cartId);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                this.removeFromCart(cartId);
            } else {
                this.updateCartDisplay();
                this.updateCartCount();
            }
        }
    },

    // تحديث عرض السلة
    updateCartDisplay: function() {
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        
        if (!cartItems) return;

        const currentLang = LanguageManager.currentLang;

        if (this.cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-bag"></i>
                    <p>${LanguageManager.translations[currentLang]?.shoppingCart || 'سلة التسوق'} ${currentLang === 'ar' ? 'فارغة' : 'is empty'}</p>
                    <button class="btn btn-primary" onclick="WomenApp.scrollToSection('products')">
                        ${LanguageManager.translations[currentLang]?.products || 'منتجاتنا'}
                    </button>
                </div>
            `;
            cartTotal.textContent = '0.00 DH';
            return;
        }

        cartItems.innerHTML = this.cart.map(item => {
            const name = item.name[currentLang] || item.name.ar;
            return `
                <div class="cart-item">
                    <img src="${item.image}" alt="${name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <h4 class="cart-item-title">${name}</h4>
                        <p class="cart-item-price">${item.price} DH</p>
                        <div class="cart-item-actions">
                            <button class="quantity-btn" onclick="WomenApp.updateQuantity(${item.cartId}, -1)">
                                <i class="fas fa-minus"></i>
                            </button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn" onclick="WomenApp.updateQuantity(${item.cartId}, 1)">
                                <i class="fas fa-plus"></i>
                            </button>
                            <button class="remove-btn" onclick="WomenApp.removeFromCart(${item.cartId})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = `${total.toFixed(2)} DH`;
    },

    // تحديث عداد السلة
    updateCartCount: function() {
        const count = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        document.querySelector('.cart-count').textContent = count;
    },

    // البحث
    toggleSearch: function() {
        const searchOverlay = document.getElementById('searchOverlay');
        searchOverlay.classList.toggle('active');
        document.getElementById('overlay').classList.toggle('active');
        
        if (searchOverlay.classList.contains('active')) {
            document.querySelector('.search-input').focus();
        }
    },

    // القائمة الجانبية للجوال
    toggleMobileMenu: function() {
        const mobileMenu = document.getElementById('mobileMenu');
        mobileMenu.classList.toggle('active');
        document.getElementById('overlay').classList.toggle('active');
    },

    // سلة التسوق الجانبية
    toggleCart: function() {
        const cartSidebar = document.getElementById('cartSidebar');
        cartSidebar.classList.toggle('active');
        document.getElementById('overlay').classList.toggle('active');
    },

    // نافذة المصادقة
    toggleAuthModal: function() {
        const authModal = document.getElementById('authModal');
        authModal.classList.toggle('active');
        document.getElementById('overlay').classList.toggle('active');
    },

    // تبديل علامات تبويب المصادقة
    switchAuthTab: function(tab) {
        document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
        
        document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
        document.getElementById(`${tab}Form`).classList.add('active');
    },

    // إغلاق جميع النوافذ المنبثقة
    closeAllModals: function() {
        document.getElementById('searchOverlay').classList.remove('active');
        document.getElementById('mobileMenu').classList.remove('active');
        document.getElementById('cartSidebar').classList.remove('active');
        document.getElementById('authModal').classList.remove('active');
        document.getElementById('overlay').classList.remove('active');
    },

    // التمرير إلى القسم
    scrollToSection: function(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            const headerHeight = document.querySelector('.main-header').offsetHeight;
            const offsetTop = section.offsetTop - headerHeight - 20;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            
            this.closeAllModals();
        }
    },

    // إعداد التنقل النشط
    setupActiveNavigation: function() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                    });
                }
            });
        }, { threshold: 0.5 });
        
        sections.forEach(section => observer.observe(section));
    },

    // إعداد حركات التمرير
    setupScrollAnimations: function() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // مراقبة العناصر المتحركة
        document.querySelectorAll('.product-card, .feature-card, .category-card, .blog-card').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    },

    // عرض نموذج الشراكة
    showPartnershipForm: function() {
        this.toggleAuthModal();
        setTimeout(() => {
            this.switchAuthTab('register');
            this.showNotification('املئي النموذج للانضمام إلى برنامج الشراكة', 'info');
        }, 500);
    },

    // التعامل مع نماذج الاتصال
    handleContactForm: function(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        
        // محاكاة إرسال النموذج
        setTimeout(() => {
            this.showNotification('شكراً لك! سنرد على رسالتك في أقرب وقت.', 'success');
            e.target.reset();
        }, 1000);
    },

    handleLoginForm: function(e) {
        e.preventDefault();
        this.showNotification('تم تسجيل الدخول بنجاح!', 'success');
        this.toggleAuthModal();
    },

    handleRegisterForm: function(e) {
        e.preventDefault();
        this.showNotification('تم إنشاء الحساب بنجاح! راجع بريدك الإلكتروني للتأكيد.', 'success');
        this.toggleAuthModal();
    },

    handleNewsletter: function(e) {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;
        this.showNotification(`شكراً للاشتراك في النشرة البريدية: ${email}`, 'success');
        e.target.reset();
    },

    // إشعارات
    showNotification: function(message, type = 'info') {
        // إزالة أي إشعارات سابقة
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close" onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        `;

        // إضافة styles للإشعارات
        if (!document.querySelector('#notification-styles')) {
            const styles = document.createElement('style');
            styles.id = 'notification-styles';
            styles.textContent = `
                .notification {
                    position: fixed;
                    top: 100px;
                    left: 20px;
                    background: white;
                    padding: 1rem 1.5rem;
                    border-radius: 12px;
                    box-shadow: 0 10px 25px rgba(0,0,0,0.15);
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    z-index: 3000;
                    animation: slideInLeft 0.3s ease;
                    border-right: 4px solid #E91E63;
                    max-width: 400px;
                }
                .notification-success { border-right-color: #4CAF50; }
                .notification-error { border-right-color: #F44336; }
                .notification-warning { border-right-color: #FF9800; }
                .notification-info { border-right-color: #2196F3; }
                .notification-content {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    flex: 1;
                }
                .notification-close {
                    background: none;
                    border: none;
                    color: #718096;
                    cursor: pointer;
                    padding: 0.25rem;
                }
                @keyframes slideInLeft {
                    from { transform: translateX(-100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `;
            document.head.appendChild(styles);
        }

        document.body.appendChild(notification);

        // إزالة تلقائية بعد 5 ثوان
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    },

    getNotificationIcon: function(type) {
        const icons = {
            'success': 'check-circle',
            'error': 'exclamation-circle',
            'warning': 'exclamation-triangle',
            'info': 'info-circle'
        };
        return icons[type] || 'info-circle';
    },

    // حركة إضافة إلى السلة
    animateAddToCart: function(productId) {
        const productCard = document.querySelector(`[data-product-id="${productId}"]`);
        const cartBtn = document.getElementById('cartBtn');
        
        if (productCard && cartBtn) {
            const productRect = productCard.getBoundingClientRect();
            const cartRect = cartBtn.getBoundingClientRect();
            
            const flyingItem = document.createElement('div');
            flyingItem.className = 'flying-item';
            flyingItem.style.cssText = `
                position: fixed;
                width: 20px;
                height: 20px;
                background: #E91E63;
                border-radius: 50%;
                z-index: 2000;
                left: ${productRect.left + productRect.width / 2}px;
                top: ${productRect.top + productRect.height / 2}px;
                pointer-events: none;
            `;
            
            document.body.appendChild(flyingItem);
            
            // الحركة
            flyingItem.animate([
                {
                    transform: 'translate(0, 0) scale(1)',
                    opacity: 1
                },
                {
                    transform: `translate(${cartRect.left - productRect.left}px, ${cartRect.top - productRect.top}px) scale(0.5)`,
                    opacity: 0
                }
            ], {
                duration: 800,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });
            
            // الإزالة بعد الانتهاء
            setTimeout(() => {
                flyingItem.remove();
            }, 800);
        }
    },

    // قائمة الرغبات (المفضلة)
    toggleWishlist: function(productId) {
        let wishlist = JSON.parse(localStorage.getItem('women_wishlist') || '[]');
        const index = wishlist.indexOf(productId);
        
        if (index > -1) {
            wishlist.splice(index, 1);
            this.showNotification('تمت الإزالة من المفضلة', 'info');
        } else {
            wishlist.push(productId);
            this.showNotification('تمت الإضافة إلى المفضلة', 'success');
        }
        
        localStorage.setItem('women_wishlist', JSON.stringify(wishlist));
        this.updateWishlistIcons();
    },

    // تحديث أيقونات المفضلة
    updateWishlistIcons: function() {
        const wishlist = JSON.parse(localStorage.getItem('women_wishlist') || '[]');
        document.querySelectorAll('.wishlist-btn').forEach(btn => {
            const productId = parseInt(btn.closest('.product-card').dataset.productId);
            const icon = btn.querySelector('i');
            
            if (wishlist.includes(productId)) {
                icon.className = 'fas fa-heart';
                icon.style.color = '#E91E63';
            } else {
                icon.className = 'far fa-heart';
                icon.style.color = '';
            }
        });
    }
};

// التهيئة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    WomenApp.init();
});

// تحديث المحتوى عند تغيير اللغة
window.addEventListener('languageChanged', function() {
    WomenApp.loadProducts();
    WomenApp.loadBlogPosts();
    WomenApp.updateCartDisplay();
});