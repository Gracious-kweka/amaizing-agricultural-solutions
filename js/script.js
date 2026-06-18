/* ============================================
   AMAZING AGRICULTURAL SOLUTIONS LIMITED
   Main JavaScript — All Interactivity
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ===== LANGUAGE TOGGLE =====
    const langToggle = document.getElementById('langToggle');
    const savedLang = localStorage.getItem('lang') || 'en';

    const i18n = {
        // Navigation
        'nav-home': { en: 'Home', sw: 'Nyumbani' },
        'nav-about': { en: 'About', sw: 'Kuhusu' },
        'nav-solutions': { en: 'Solutions', sw: 'Suluhisho' },
        'nav-products': { en: 'Products', sw: 'Bidhaa' },
        'nav-impact': { en: 'Impact', sw: 'Athari' },
        'nav-gallery': { en: 'Gallery', sw: 'Picha' },
        'nav-videos': { en: 'Videos', sw: 'Video' },
        'nav-contact': { en: 'Contact', sw: 'Wasiliana' },

        // Hero
        'hero-badge': { en: 'AMAZING AGRICULTURAL SOLUTIONS LIMITED', sw: 'AMAZING AGRICULTURAL SOLUTIONS LIMITED' },
        'hero-title': { en: 'For Better Life<br/>of the World', sw: 'Kwa Maisha Bora<br/>ya Dunia' },
        'hero-typing-label': { en: 'We Offer', sw: 'Tunatoa' },
        'hero-btn-solutions': { en: 'Explore Our Solutions', sw: 'Gundua Suluhisho Zetu' },
        'hero-btn-partner': { en: 'Partner With Us', sw: 'Shirikiana Nasi' },
        'hero-stat-yield': { en: 'Yield Increase', sw: 'Ongezeko la Mavuno' },
        'hero-stat-countries': { en: 'Countries', sw: 'Nchi' },

        // Scroll
        'scroll': { en: 'Scroll', sw: 'Tembeza' },

        // About
        'about-tag': { en: 'Company Profile', sw: 'Wasifu wa Kampuni' },
        'about-title': { en: 'Company Profile', sw: 'Wasifu wa Kampuni' },
        'about-desc': { en: 'AMAZING AGRICULTURAL SOLUTIONS LIMITED &mdash; For Better Life of the World.', sw: 'AMAZING AGRICULTURAL SOLUTIONS LIMITED &mdash; Kwa Maisha Bora ya Dunia.' },
        'about-overview-title': { en: 'Company Overview <span>Utangulizi</span>', sw: 'Utangulizi wa Kampuni <span>Company Overview</span>' },
        'about-overview-sub': { en: 'Introduction', sw: 'Utangulizi' },
        'about-overview-p1': { en: 'AMAZING AGRICULTURAL SOLUTIONS LIMITED is an innovative agribusiness company dedicated to providing sustainable solutions in agriculture, livestock, fisheries, and environmental conservation. The company is committed to improving productivity, promoting food security, enhancing animal health, and supporting community development through modern and environmentally friendly practices.', sw: 'AMAZING AGRICULTURAL SOLUTIONS LIMITED ni kampuni bunifu ya kilimo biashara inayojitolea kutoa suluhisho endelevu katika kilimo, ufugaji, uvuvi, na uhifadhi wa mazingira. Kampuni imejitolea kuboresha tija, kukuza usalama wa chakula, kuimarisha afya ya wanyama, na kusaidia maendeleo ya jamii kupitia mazoea ya kisasa na rafiki kwa mazingira.' },
        'about-overview-p2': { en: 'Our focus is to empower farmers, livestock keepers, and agricultural stakeholders with reliable products, knowledge, and technologies that contribute to economic growth and sustainable development.', sw: 'Lengo letu ni kuwawezesha wakulima, wafugaji, na wadau wa kilimo kwa bidhaa za kuaminika, maarifa, na teknolojia zinazochangia ukuaji wa uchumi na maendeleo endelevu.' },
        'values-title': { en: 'Core Values <span>Our Core Values</span>', sw: 'Maadili ya Kampuni <span>Core Values</span>' },
        'values-sub': { en: 'Our Core Values', sw: 'Maadili yetu ya Msingi' },

        // Solutions
        'solutions-tag': { en: 'What We Do', sw: 'Tunachofanya' },
        'solutions-title': { en: 'Smart Agriculture Solutions', sw: 'Suluhisho za Kilimo Smart' },
        'solutions-desc': { en: 'Transforming farming through modern technology and eco-friendly solutions', sw: 'Tunabadilisha kilimo kupitia teknolojia za kisasa na suluhisho rafiki kwa mazingira' },

        'sol-1-title': { en: 'Soil Health Improvement', sw: 'Uboreshaji wa Afya ya Udongo' },
        'sol-1-desc': { en: 'Improving soil fertility through microbial technologies that restore minerals and increase production capacity.', sw: 'Kuimarisha rutuba ya udongo kwa teknolojia za microbial zinazorejesha madini na kuongeza uwezo wa uzalishaji.' },
        'sol-1-li-1': { en: 'Microbial soil restoration', sw: 'Urejeshaji wa udongo kwa microbial' },
        'sol-1-li-2': { en: 'Organic matter enrichment', sw: 'Uboreshaji wa viumbe hai' },

        'sol-2-title': { en: 'Organic Fertilizers', sw: 'Mbolea za Asili' },
        'sol-2-desc': { en: 'Natural fertilizers made with advanced technology to increase production without damaging the soil.', sw: 'Mbolea za asili zinazotengenezwa kwa teknolojia ya hali ya juu kuongeza uzalishaji bila kuharibu udongo.' },
        'sol-2-li-1': { en: '100% organic inputs', sw: 'Pembejeo za asili 100%' },
        'sol-2-li-2': { en: 'Cost-effective farming', sw: 'Kilimo cha gharama nafuu' },

        'sol-3-title': { en: 'Microbial Technology', sw: 'Teknolojia ya Microbial' },
        'sol-3-desc': { en: 'Live microorganism technology to improve plant health and increase resistance to diseases.', sw: 'Teknolojia ya vijidudu hai kuboresha afya ya mimea na kuongeza upinzani dhidi ya magonjwa.' },
        'sol-3-li-1': { en: 'Beneficial microorganisms', sw: 'Vijidudu vyenye manufaa' },
        'sol-3-li-2': { en: 'Natural disease resistance', sw: 'Upinzani wa asili dhidi ya magonjwa' },

        'sol-4-title': { en: 'Crop Protection', sw: 'Ulinzi wa Mazao' },
        'sol-4-desc': { en: 'Natural solutions to protect crops from diseases and pests without harmful chemicals.', sw: 'Suluhisho za asili za kulinda mazao dhidi ya magonjwa na wadudu bila kemikali hatari.' },
        'sol-4-li-1': { en: 'Natural pest control', sw: 'Udhibiti wa asili wa wadudu' },
        'sol-4-li-2': { en: 'Eco-friendly solutions', sw: 'Suluhisho rafiki kwa mazingira' },
        'sol-4-caption': { en: 'Healthy Okra flowers &mdash; proof of natural protection', sw: 'Maua ya Bamia yenye afya &mdash; ushahidi wa kinga ya asili' },

        // Products
        'products-tag': { en: 'Our Products', sw: 'Bidhaa Zetu' },
        'products-title': { en: 'Premium Agricultural Solutions', sw: 'Suluhisho za Kilimo za Hali ya Juu' },
        'products-desc': { en: 'Modern products with international quality for the African farmer', sw: 'Bidhaa za kisasa zenye ubora wa kimataifa kwa mkulima wa Afrika' },

        'prod-1-title': { en: 'Liquid Bio Fertilizer', sw: 'Mbolea ya Maji ya Bio' },
        'prod-1-desc': { en: 'Liquid fertilizer with live microorganisms that increases soil fertility and stimulates plant growth. Results are visible on maize and other crops.', sw: 'Mbolea ya maji yenye vijidudu hai inayoongeza rutuba ya udongo na kuchochea ukuaji wa mimea. Matokeo yanaonekana kwenye mazao ya mahindi na mengineyo.' },
        'prod-1-ben-1': { en: 'Rapid absorption', sw: 'Kufyonzwa kwa haraka' },
        'prod-1-ben-2': { en: '40% more yield', sw: 'Mavuno 40% zaidi' },
        'prod-1-ben-3': { en: 'Easy application', sw: 'Matumizi rahisi' },

        'prod-2-title': { en: 'Soil Microbial Activator', sw: 'Kichocheo cha Udongo cha Microbial' },
        'prod-2-desc': { en: 'Microbial activator that restores soil health and increases natural fertility. Crops like pumpkins thrive well.', sw: 'Kichocheo cha vijidudu hai kinachorejesha afya ya udongo na kuongeza rutuba ya asili. Mazao kama maboga yanastawi vizuri.' },
        'prod-2-ben-1': { en: 'Restores soil health', sw: 'Hurejesha afya ya udongo' },
        'prod-2-ben-2': { en: 'Reduces fertilizer need', sw: 'Hupunguza hitaji la mbolea' },
        'prod-2-ben-3': { en: 'Long-term fertility', sw: 'Rutuba ya muda mrefu' },

        'prod-3-title': { en: 'Natural Pest Control', sw: 'Dawa ya Asili ya Wadudu' },
        'prod-3-desc': { en: 'Natural pesticide to control insects and plant diseases without using harmful chemicals. Okra and other crops are naturally protected.', sw: 'Dawa ya asili ya kuudhibiti wadudu na magonjwa ya mimea bila kutumia kemikali hatari. Bamia na mazao mengine yanalindwa kwa asili.' },
        'prod-3-ben-1': { en: '100% natural', sw: 'Asili 100%' },
        'prod-3-ben-2': { en: 'Safe for crops', sw: 'Salama kwa mazao' },
        'prod-3-ben-3': { en: 'Eco-friendly', sw: 'Rafiki kwa mazingira' },

        'prod-4-title': { en: 'Plant Growth Booster', sw: 'Kichocheo cha Ukuaji wa Mimea' },
        'prod-4-desc': { en: 'Natural growth booster that increases yield and improves crop quality. Fruits like passion grow bigger with better quality.', sw: 'Kichocheo cha ukuaji cha asili kinachoongeza mavuno na kuboresha ubora wa mazao. Matunda kama passion yanakuwa makubwa na yenye ubora.' },
        'prod-4-ben-1': { en: 'Faster growth', sw: 'Ukuaji wa haraka' },
        'prod-4-ben-2': { en: 'Higher quality yield', sw: 'Mavuno ya ubora wa juu' },
        'prod-4-ben-3': { en: 'Drought resistance', sw: 'Ustahimilivu wa ukame' },

        'quick-view': { en: 'Quick View', sw: 'Tazama Haraka' },

        // Soil Meter
        'meter-tag': { en: 'Interactive Tool', sw: 'Zana ya Maingiliano' },
        'meter-title': { en: 'Check Your Soil Health Score', sw: 'Angalia Alama ya Afya ya Udongo Wako' },
        'meter-desc': { en: 'Get a quick assessment of your soil health and get product recommendations that suit you', sw: 'Pata tathmini ya haraka ya afya ya udongo wako na upate mapendekezo ya bidhaa zinazofaa' },
        'meter-som': { en: 'Soil Organic Matter', sw: 'Viumbe Hai vya Udongo' },
        'meter-moist': { en: 'Moisture Level', sw: 'Kiwango cha Unyevu' },
        'meter-micro': { en: 'Microbial Activity', sw: 'Shughuli za Microbial' },
        'meter-rec': { en: 'Try our Soil Microbial Activator', sw: 'Jaribu Kichocheo chetu cha Udongo cha Microbial' },

        // Impact
        'impact-tag': { en: 'Our Impact', sw: 'Athari Zetu' },
        'impact-title': { en: 'Transforming Farmers\' Lives', sw: 'Kubadilisha Maisha ya Wakulima' },
        'impact-desc': { en: 'Real results we bring to African farmers', sw: 'Matokeo halisi tunayowaletea wakulima wa Afrika' },
        'impact-yield-title': { en: 'Yield Increase', sw: 'Ongezeko la Mavuno' },
        'impact-yield-desc': { en: 'Yield increases by 30 to 60 percent using our products', sw: 'Mavuno yanaongezeka kwa asilimia 30 hadi 60 kwa kutumia bidhaa zetu' },
        'impact-soil-title': { en: 'Soil Health Improved', sw: 'Afya ya Udongo Imeboreka' },
        'impact-soil-desc': { en: '85 percent of farmers report improved soil health', sw: 'Asilimia 85 ya wakulima wanaripoti kuboreka kwa afya ya udongo wao' },
        'impact-cost-title': { en: 'Cost Reduction', sw: 'Kupunguza Gharama' },
        'impact-cost-desc': { en: 'Reducing input costs by up to 40 percent', sw: 'Kupunguza gharama za pembejeo kwa hadi asilimia 40' },

        // Carousel
        'carousel-title': { en: 'Farmer Stories <span>Matunio ya Wakulima Wetu</span>', sw: 'Matunio ya Wakulima Wetu <span>Farmer Stories</span>' },
        'carousel-sub': { en: 'Testimonials from our farmers', sw: 'Ushuhuda kutoka kwa wakulima wetu' },

        // Gallery
        'gallery-tag': { en: 'Our Gallery', sw: 'Picha Zetu' },
        'gallery-title': { en: 'See the Difference', sw: 'Ona Tofauti' },
        'gallery-desc': { en: 'Photos of our farmers, their crops, and the impact of our products on the farm', sw: 'Picha za wakulima wetu, mazao yao, na athari za bidhaa zetu shambani' },
        'gallery-all': { en: 'All', sw: 'Zote' },
        'gallery-crops': { en: 'Crops', sw: 'Mazao' },
        'gallery-farmers': { en: 'Farmers', sw: 'Wakulima' },
        'gallery-products': { en: 'Products', sw: 'Bidhaa' },

        'gal-ov-1': { en: 'Healthy Maize', sw: 'Mahindi Yenye Afya' },
        'gal-desc-1': { en: 'Maize crop treated with Liquid Bio Fertilizer &mdash; 50% yield increase', sw: 'Mahindi yaliyotibiwa kwa Mbolea ya Maji ya Bio &mdash; ongezeko la mavuno 50%' },
        'gal-ov-2': { en: 'Quality Pumpkins', sw: 'Maboga Bora' },
        'gal-desc-2': { en: 'Pumpkins grown using Soil Microbial Activator &mdash; larger and healthier', sw: 'Maboga yaliyooteshwa kwa Kichocheo cha Udongo &mdash; makubwa na yenye afya' },
        'gal-ov-3': { en: 'Fresh Okra', sw: 'Bamia Safi' },
        'gal-desc-3': { en: 'Okra protected with Natural Pest Control &mdash; no chemicals used', sw: 'Bamia iliyolindwa kwa Dawa ya Asili ya Wadudu &mdash; hakuna kemikali' },
        'gal-ov-4': { en: 'Okra Flowers', sw: 'Maua ya Bamia' },
        'gal-desc-4': { en: 'Okra flowers in full bloom &mdash; sign of healthy soil and plant vitality', sw: 'Maua ya Bamia yaliyochanua &mdash; ishara ya udongo wenye afya na uhai wa mimea' },
        'gal-ov-5': { en: 'Quality Passion Fruits', sw: 'Passion Fruit Bora' },
        'gal-desc-5': { en: 'Passion fruits grown with Plant Growth Booster &mdash; high quality yield', sw: 'Passion zilizooteshwa kwa Kichocheo cha Ukuaji &mdash; mavuno ya ubora wa juu' },
        'gal-ov-6': { en: 'Traditional Fruits', sw: 'Matunda ya Asili' },
        'gal-desc-6': { en: 'Traditional fruits thriving with our organic soil enrichment program', sw: 'Matunda ya asili yanayostawi kwa programu yetu ya uboreshaji wa udongo' },
        'gal-ov-7': { en: 'Local Spinach', sw: 'Mchicha wa Kienyeji' },
        'gal-desc-7': { en: 'Local spinach grown organically &mdash; farmer reports 60% more harvest', sw: 'Mchicha wa kienyeji uliopandwa kwa asili &mdash; mkulima anaripoti mavuno 60% zaidi' },
        'gal-ov-8': { en: 'Successful Farmer', sw: 'Mkulima Anaefanikiwa' },
        'gal-desc-8': { en: 'A proud farmer showcasing his maize harvest after using our solutions', sw: 'Mkulima anayejivunia mavuno yake ya mahindi baada ya kutumia suluhisho zetu' },
        'gal-ov-9': { en: 'Healthy Farm Landscape', sw: 'Shamba Kubwa Lenye Afya' },
        'gal-desc-9': { en: 'Vast farmland transformed with Amazing Agri solutions &mdash; healthy, green, productive', sw: 'Shamba kubwa lililobadilishwa na suluhisho za Amazing Agri &mdash; lenye afya, kijani, na tija' },
        'gal-ov-10': { en: 'Team with Farmers', sw: 'Timu na Wakulima' },
        'gal-desc-10': { en: 'Amazing Agricultural Solutions team working hand-in-hand with local farmers', sw: 'Timu ya Amazing Agricultural Solutions ikifanya kazi bega kwa bega na wakulima' },
        'gal-ov-11': { en: 'Healthy Crops', sw: 'Mazao Yenye Afya' },
        'gal-desc-11': { en: 'Healthy thriving crops treated with Amazing Agri organic solutions', sw: 'Mazao yenye afya yaliyotibiwa kwa suluhisho za asili za Amazing Agri' },
        'gal-ov-12': { en: 'Green Farmland', sw: 'Shamba la Kijani' },
        'gal-desc-12': { en: 'Lush green farmland showing the power of sustainable agriculture', sw: 'Shamba la kijani kibichi linaloonesha nguvu ya kilimo endelevu' },
        'gal-ov-13': { en: 'Farmer at Work', sw: 'Mkulima Kazini' },
        'gal-desc-13': { en: 'A dedicated farmer using our bio-fertilizer for better harvests', sw: 'Mkulima aliyejitolea akitumia mbolea yetu ya bio kwa mavuno bora' },
        'gal-ov-14': { en: 'Excellent Crop Growth', sw: 'Ukuaji Bora wa Mazao' },
        'gal-desc-14': { en: 'Vibrant crop growth achieved through microbial technology', sw: 'Ukuaji mzuri wa mazao unaopatikana kwa teknolojia ya microbial' },
        'gal-ov-15': { en: 'Farming Community', sw: 'Jamii ya Wakulima' },
        'gal-desc-15': { en: 'Farming communities coming together for a sustainable future', sw: 'Jamii za wakulima zinazokutana kwa ajili ya mustakabali endelevu' },
        'gal-ov-16': { en: 'Bountiful Harvest', sw: 'Mavuno Mengi' },
        'gal-desc-16': { en: 'A bountiful harvest made possible with Amazing Agri solutions', sw: 'Mavuno mengi yaliyowezeshwa na suluhisho za Amazing Agri' },

        // Videos
        'videos-tag': { en: 'Video Highlights', sw: 'Matukio ya Video' },
        'videos-title': { en: 'See Amazing Agri in Action', sw: 'Tazama Amazing Agri Ikifanya Kazi' },
        'videos-desc': { en: 'Videos of our farms and farmers using our products', sw: 'Video za mashamba yetu na wakulima wanaotumia bidhaa zetu' },
        'vid-1-title': { en: 'Our Farming Impact', sw: 'Athari Zetu za Kilimo' },
        'vid-1-desc': { en: 'See how our products are transforming farming', sw: 'Angalia jinsi bidhaa zetu zinavyobadilisha kilimo' },
        'vid-2-title': { en: 'Farmer Success Story', sw: 'Hadithi ya Mkulima Mfanisi' },
        'vid-2-desc': { en: 'Farmers sharing their experience with Amazing Agri', sw: 'Wakulima wakielezea uzoefu wao na Amazing Agri' },
        'vid-3-title': { en: 'Our Solutions at Work', sw: 'Suluhisho Zetu Kazini' },
        'vid-3-desc': { en: 'Our technology in action on the farm', sw: 'Teknolojia yetu ikiwa kazini mashambani' },

        // FAQ
        'faq-tag': { en: 'FAQ', sw: 'Maswali' },
        'faq-title': { en: 'Frequently Asked Questions', sw: 'Maswali Yanayoulizwa Mara Kwa Mara' },
        'faq-desc': { en: 'Common questions about our products and services', sw: 'Maswali ya kawaida kuhusu bidhaa na huduma zetu' },
        'faq-q-1': { en: 'Are your products safe for the environment?', sw: 'Je, bidhaa zenu ni salama kwa mazingira?' },
        'faq-a-1': { en: 'Yes, all our products are natural and contain no harmful chemicals. They are made with microbial technology that is environmentally friendly and supports biodiversity conservation.', sw: 'Ndiyo, bidhaa zetu zote ni za asili na hazina kemikali hatari. Zinatengenezwa kwa teknolojia ya microbial ambayo ni rafiki kwa mazingira na inasaidia uhifadhi wa bioanuwai.' },
        'faq-q-2': { en: 'Which crops can the products be used on?', sw: 'Bidhaa zinaweza kutumika kwa mazao gani?' },
        'faq-a-2': { en: 'Our products are suitable for various crops including maize, pumpkins, okra, passion fruits, spinach, fruits, vegetables, and more. They work well on all soil types.', sw: 'Bidhaa zetu zinafaa kwa mazao mbalimbali ikiwemo mahindi, maboga, bamia, passion, mchicha, matunda, mbogamboga, na mengineyo. Zinafanya kazi vizuri kwenye udongo wa aina zote.' },
        'faq-q-3': { en: 'How much can yields increase?', sw: 'Je, mavuno yanaongezeka kwa kiasi gani?' },
        'faq-a-3': { en: 'Our farmers report yield increases between 30 and 60 percent, depending on crop type and soil conditions. Some have achieved more than double their harvest.', sw: 'Wakulima wetu wanaripoti ongezeko la mavuno kati ya asilimia 30 hadi 60, kulingana na aina ya mazao na hali ya udongo. Wengine wamepata ongezeko zaidi ya mara mbili.' },
        'faq-q-4': { en: 'Where can I get your products?', sw: 'Ninaweza kupata bidhaa zenu wapi?' },
        'faq-a-4': { en: 'Our products are available at our Dar es Salaam office, and through our distributors across Tanzania, Kenya, Uganda, and Rwanda. We can also ship directly to you.', sw: 'Bidhaa zetu zinapatikana katika ofisi zetu za Dar es Salaam, na pia kupitia wafanyabiashara wetu waliopo kote Tanzania, Kenya, Uganda, na Rwanda. Pia tunaweza kukushtumia moja kwa moja.' },
        'faq-q-5': { en: 'Do you provide training for farmers?', sw: 'Je, mna mafunzo kwa wakulima?' },
        'faq-a-5': { en: 'Yes, we provide training to farmers through our programs and also in-person training in farmer groups. We have a team of agricultural experts providing advisory services.', sw: 'Ndiyo, tunatoa mafunzo kwa wakulima kupitia programu zetu, na pia mafunzo ya ana kwa ana katika vikundi vya wakulima. Tuna timu ya wataalamu wa kilimo inayotoa ushauri.' },

        // Contact
        'contact-tag': { en: 'Get In Touch', sw: 'Wasiliana Nasi' },
        'contact-title': { en: 'Contact & Global Partners', sw: 'Wasiliana na Washirika Wetu' },
        'contact-desc': { en: 'We are happy to hear from you. Contact us today.', sw: 'Tuna furaha kusikia kutoka kwako. Wasiliana nasi leo.' },
        'contact-office': { en: 'Head Office', sw: 'Ofisi Kuu' },
        'contact-phone': { en: 'Phone', sw: 'Simu' },
        'contact-email': { en: 'Email', sw: 'Barua Pepe' },
        'form-name': { en: 'Your Name', sw: 'Jina Lako' },
        'form-email': { en: 'Email Address', sw: 'Barua Pepe' },
        'form-subject': { en: 'Subject', sw: 'Mada' },
        'form-message': { en: 'Your Message', sw: 'Ujumbe Wako' },
        'form-send': { en: 'Send Message', sw: 'Tuma Ujumbe' },
        'form-sending': { en: 'Sending...', sw: 'Inatuma...' },
        'form-sent': { en: 'Message Sent!', sw: 'Ujumbe Umetumwa!' },
        'inquiry-btn': { en: 'Inquire Now', sw: 'Uliza Sasa' },

        // Footer
        'footer-quick': { en: 'Quick Links', sw: 'Viungo vya Haraka' },
        'footer-products': { en: 'Products', sw: 'Bidhaa' },
        'footer-newsletter': { en: 'Stay Updated', sw: 'Pata Taarifa' },
        'footer-newsletter-p': { en: 'Subscribe to our newsletter for latest innovations', sw: 'Jisajili kwa jarida letu la ubunifu wa hivi karibuni' },
        'footer-email-placeholder': { en: 'Your email', sw: 'Barua pepe yako' },
        'footer-copy': { en: 'All rights reserved.', sw: 'Haki zote zimehifadhiwa.' },
        'footer-designed': { en: 'Designed by GPKTechLab.', sw: 'Imeundwa na GPKTechLab.' },

        // Parallax sections
        'parallax-1-title': { en: 'Better Farming, Better Life', sw: 'Kilimo Bora, Maisha Bora' },
        'parallax-1-desc': { en: 'Better Farming, Better Life &mdash; empowering African farmers with sustainable technology', sw: 'Kilimo Bora, Maisha Bora &mdash; kuwawezesha wakulima wa Afrika kwa teknolojia endelevu' },
        'parallax-2-title': { en: 'Healthy Soil, Healthy Crops', sw: 'Udongo Wenye Afya, Mazao Yenye Afya' },
        'parallax-2-desc': { en: 'Our microbial technology restores soil health naturally for sustainable farming', sw: 'Teknolojia yetu ya microbial inarejesha afya ya udongo kwa asili kwa kilimo endelevu' },

        // WhatsApp
        'whatsapp-tooltip': { en: 'Chat with us!', sw: 'Ongea nasi!' },

        // Modal product badge labels
        'badge-best': { en: 'Best Seller', sw: 'Inauzika Sana' },
        'badge-new': { en: 'New', sw: 'Mpya' },
        'badge-organic': { en: 'Organic', sw: 'Asili' },
        'badge-popular': { en: 'Popular', sw: 'Maarufu' },

        // Gauge labels
        'gauge-low': { en: 'Needs Improvement', sw: 'Inahitaji Kuboreshwa' },
        'gauge-fair': { en: 'Fair', sw: 'Wastani' },
        'gauge-good': { en: 'Good', sw: 'Nzuri' },
        'gauge-vgood': { en: 'Very Good', sw: 'Nzuri Sana' },
        'gauge-excellent': { en: 'Excellent!', sw: 'Bora Kabisa!' },

        // About section remaining
        'philosophy-text': { en: 'We believe that a better world begins with sustainable agriculture, healthy livestock, environmental protection, and continuous innovation. Through quality products and services, we strive to improve the livelihoods of farmers and communities while preserving natural resources for future generations.', sw: 'Tunaamini kuwa dunia bora huanza na kilimo endelevu, ufugaji bora, ulinzi wa mazingira, na uvumbuzi wa kuendelea. Kupitia bidhaa na huduma bora, tunajitahidi kuboresha maisha ya wakulima na jamii huku tukihifadhi maliasili kwa vizazi vijavyo.' },
        'philosophy-footer': { en: '&mdash; Company Philosophy <span>Falsafa ya Kampuni</span>', sw: '&mdash; Falsafa ya Kampuni <span>Company Philosophy</span>' },

        'vma-vision': { en: 'Vision <span>Dira</span>', sw: 'Dira <span>Vision</span>' },
        'vma-vision-p': { en: 'To become a leading global agricultural solutions company that transforms farming and livestock production through innovation, sustainability, and excellence for a better world.', sw: 'Kuwa kampuni inayoongoza duniani katika suluhisho za kilimo inayobadilisha kilimo na ufugaji kwa uvumbuzi, uendelevu, na ubora kwa ajili ya dunia bora.' },
        'vma-mission': { en: 'Mission <span>Dhima</span>', sw: 'Dhima <span>Mission</span>' },
        'vma-mission-p': { en: 'To provide innovative, effective, and sustainable agricultural solutions that improve productivity, protect the environment, and enhance the quality of life for farmers, livestock keepers, and communities worldwide.', sw: 'Kutoa suluhisho za kilimo bunifu, zenye ufanisi, na endelevu zinazoboresha tija, kulinda mazingira, na kuinua ubora wa maisha kwa wakulima, wafugaji, na jamii duniani kote.' },
        'vma-aim': { en: 'Aim <span>Lengo Kuu</span>', sw: 'Lengo Kuu <span>Aim</span>' },
        'vma-aim-p': { en: 'To empower farmers and livestock keepers with quality products, practical knowledge, and modern technologies that increase productivity, improve income, strengthen food security, and build resilient communities.', sw: 'Kuwawezesha wakulima na wafugaji kwa bidhaa bora, maarifa ya vitendo, na teknolojia za kisasa zinazoongeza tija, kuboresha kipato, kuimarisha usalama wa chakula, na kujenga jamii zenye uwezo.' },

        // Values
        'val-1-title': { en: 'Innovation', sw: 'Ubunifu' },
        'val-1-desc': { en: 'We continuously develop modern agricultural solutions that address real-world farming challenges.', sw: 'Tunaendelea kuendeleza suluhisho za kisasa za kilimo zinazokabiliana na changamoto halisi za kilimo.' },
        'val-2-title': { en: 'Integrity', sw: 'Uadilifu' },
        'val-2-desc': { en: 'We conduct our business with honesty, transparency, accountability, and professionalism.', sw: 'Tunaendesha biashara yetu kwa uaminifu, uwazi, uwajibikaji, na taaluma.' },
        'val-3-title': { en: 'Quality', sw: 'Ubora' },
        'val-3-desc': { en: 'We are committed to delivering products and services of the highest quality standards.', sw: 'Tumejitolea kutoa bidhaa na huduma za viwango vya juu zaidi vya ubora.' },
        'val-4-title': { en: 'Sustainability', sw: 'Uendelevu' },
        'val-4-desc': { en: 'We promote environmentally responsible practices that ensure long-term agricultural success.', sw: 'Tunakuza mazoea ya kuwajibika kwa mazingira yanayohakikisha mafanikio ya muda mrefu ya kilimo.' },
        'val-5-title': { en: 'Customer Commitment', sw: 'Kujitolea kwa Wateja' },
        'val-5-desc': { en: 'Our customers\' success is our priority, and we strive to exceed their expectations.', sw: 'Mafanikio ya wateja wetu ni kipaumbele chetu, na tunajitahidi kuzidi matarajio yao.' },
        'val-6-title': { en: 'Excellence', sw: 'Ubora wa Juu' },
        'val-6-desc': { en: 'We pursue excellence in every aspect of our operations and services.', sw: 'Tunafuata ubora katika kila nyanja ya shughuli na huduma zetu.' },
        'val-7-title': { en: 'Teamwork', sw: 'Timu' },
        'val-7-desc': { en: 'We believe in collaboration, partnership, and mutual respect to achieve common goals.', sw: 'Tunaamini katika ushirikiano, kushirikiana, na kuheshimiana ili kufikia malengo yetu.' },
        'val-8-title': { en: 'Social Responsibility', sw: 'Wajibu wa Jamii' },
        'val-8-desc': { en: 'We contribute positively to society through sustainable agricultural development and community empowerment.', sw: 'Tunachangia vyema kwa jamii kupitia maendeleo endelevu ya kilimo na uwezeshaji wa jamii.' },

        // About culture, products section, why choose, goals
        'about-culture-title': { en: '<i class="fas fa-users-cog"></i> Our Culture <span>Utamaduni wa Kampuni</span>', sw: '<i class="fas fa-users-cog"></i> Utamaduni wa Kampuni <span>Our Culture</span>' },
        'about-culture-p': { en: 'At AMAZING AGRICULTURAL SOLUTIONS LIMITED, we promote a culture of:', sw: 'Katika AMAZING AGRICULTURAL SOLUTIONS LIMITED, tunakuza utamaduni wa:' },
        'about-products-title': { en: '<i class="fas fa-box-open"></i> Products &amp; Services <span>Bidhaa na Huduma</span>', sw: '<i class="fas fa-box-open"></i> Bidhaa na Huduma <span>Products &amp; Services</span>' },
        'about-why-title': { en: '<i class="fas fa-star"></i> Why Choose Us <span>Kwanini Utuchague?</span>', sw: '<i class="fas fa-star"></i> Kwanini Utuchague? <span>Why Choose Us</span>' },
        'about-goals-title': { en: '<i class="fas fa-chart-line"></i> Five-Year Strategic Goals <span>Malengo ya Miaka Mitano</span>', sw: '<i class="fas fa-chart-line"></i> Malengo ya Miaka Mitano <span>Five-Year Strategic Goals</span>' },

        'ph-badge-current': { en: 'Current', sw: 'Sasa' },
        'ph-badge-future': { en: 'Future', sw: 'Baadaye' },
        'ph-title': { en: 'BIO SHAMBA SHIELD', sw: 'BIO SHAMBA SHIELD' },
        'ph-desc': { en: 'A natural and innovative solution designed to support livestock health, strengthen immunity, improve productivity, and promote sustainable livestock management.', sw: 'Suluhisho la asili na bunifu lililoundwa kusaidia afya ya mifugo, kuimarisha kinga, kuboresha tija, na kukuza usimamizi endelevu wa mifugo.' },
        'ph-coming-title': { en: 'Coming Services', sw: 'Huduma Zinazokuja' },

        // Closing
        'closing-p': { en: 'Together, we are building a healthier, more productive, and sustainable future for agriculture, livestock, and communities.', sw: 'Kwa pamoja, tunajenga mustakabali wenye afya, tija zaidi, na endelevu kwa kilimo, mifugo, na jamii.' },
        'closing-sub': { en: 'For Better Life of the World.', sw: 'Kwa Maisha Bora ya Dunia.' }
    };

    function applyLanguage(lang) {
        if (!lang) lang = 'en';
        document.documentElement.setAttribute('data-lang', lang);
        if (langToggle) langToggle.textContent = lang === 'en' ? 'EN' : 'SW';

        // Translate data-i18n elements
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (i18n[key] && i18n[key][lang]) {
                el.innerHTML = i18n[key][lang];
            }
        });

        // Translate placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (i18n[key] && i18n[key][lang]) {
                el.placeholder = i18n[key][lang];
            }
        });

        // Update typing phrases based on language
        updateTypingPhrases(lang);

        // Update product modal badge language
        document.querySelectorAll('.modal-badge').forEach(badge => {
            const text = badge.textContent.trim();
            const badgeKey = {
                'Best Seller': 'badge-best',
                'Inauzika Sana': 'badge-best',
                'New': 'badge-new',
                'Mpya': 'badge-new',
                'Organic': 'badge-organic',
                'Asili': 'badge-organic',
                'Popular': 'badge-popular',
                'Maarufu': 'badge-popular'
            };
            const key = badgeKey[text];
            if (key && i18n[key] && i18n[key][lang]) {
                badge.textContent = i18n[key][lang];
            }
        });

        // Update gauge label if visible
        const gaugeLabel = document.getElementById('gaugeLabel');
        if (gaugeLabel) {
            const text = gaugeLabel.textContent.trim();
            const gaugeKey = {
                'Needs Improvement': 'gauge-low',
                'Inahitaji Kuboreshwa': 'gauge-low',
                'Fair': 'gauge-fair',
                'Wastani': 'gauge-fair',
                'Good': 'gauge-good',
                'Nzuri': 'gauge-good',
                'Very Good': 'gauge-vgood',
                'Nzuri Sana': 'gauge-vgood',
                'Excellent!': 'gauge-excellent',
                'Bora Kabisa!': 'gauge-excellent'
            };
            const key = gaugeKey[text];
            if (key && i18n[key] && i18n[key][lang]) {
                gaugeLabel.textContent = i18n[key][lang];
            }
        }

        // Update gauge recommendation
        const gaugeRec = document.getElementById('gaugeRec');
        if (gaugeRec) {
            const key = 'meter-rec';
            if (i18n[key] && i18n[key][lang]) {
                gaugeRec.innerHTML = `<i class="fas fa-leaf"></i> ${i18n[key][lang]}`;
            }
        }

        // Update carousel content references
        updateCarouselLanguage(lang);

        localStorage.setItem('lang', lang);
    }

    // Typing phrases (declared early so applyLanguage can reference them)
    let typingPhrasesEN = [
        'Sustainable Farming Solutions',
        'Natural Bio Fertilizers',
        'Microbial Technology',
        'Digital Advisory',
        'More Yield, Less Cost'
    ];
    let typingPhrasesSW = [
        'Suluhisho za Kilimo Endelevu',
        'Bio Fertilizers za Asili',
        'Teknolojia ya Microbial',
        'Ushauri wa Kidigitali',
        'Mavuno Zaidi, Gharama Nafuu'
    ];
    let currentPhrases = [...typingPhrasesSW];

    // Typing animation state
    const typingText = document.getElementById('typingText');
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function updateTypingPhrases(lang) {
        currentPhrases = lang === 'en' ? [...typingPhrasesEN] : [...typingPhrasesSW];
        if (typingText) {
            phraseIndex = 0;
            charIndex = 0;
            isDeleting = false;
        }
    }

    function updateCarouselLanguage(lang) {
        // Carousel slide text is handled by data-i18n on individual elements
    }

    // Apply saved language on load
    applyLanguage(savedLang);

    if (langToggle) {
        langToggle.addEventListener('click', () => {
            const currentLang = document.documentElement.getAttribute('data-lang') || 'en';
            applyLanguage(currentLang === 'en' ? 'sw' : 'en');
        });
    }

    // ===== PRELOADER =====
    window.addEventListener('load', () => {
        const preloader = document.getElementById('preloader');
        preloader.classList.add('hidden');
    });
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        if (preloader) preloader.classList.add('hidden');
    }, 2000);

    // ===== SCROLL PROGRESS BAR =====
    const scrollProgress = document.getElementById('scrollProgress');
    window.addEventListener('scroll', () => {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        scrollProgress.style.width = scrolled + '%';
    });

    // ===== CURSOR GLOW =====
    const cursorGlow = document.getElementById('cursorGlow');
    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    });

    // ===== NAVBAR SCROLL =====
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');

        if (window.scrollY > 500) backToTop.classList.add('visible');
        else backToTop.classList.remove('visible');

        updateActiveNavLink();
    });

    // ===== MOBILE HAMBURGER =====
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.innerHTML = navMenu.classList.contains('active')
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });

    // ===== ACTIVE NAV LINK =====
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        let current = '';

        sections.forEach(section => {
            if (!section.id) return;
            const top = section.offsetTop - 120;
            const bottom = top + section.offsetHeight;
            if (window.scrollY >= top && window.scrollY < bottom) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    // ===== TYPING ANIMATION =====

    if (typingText) {
        function typeEffect() {
            if (currentPhrases.length === 0) return;
            const currentPhrase = currentPhrases[phraseIndex];
            if (!currentPhrase) return;
            if (isDeleting) {
                typingText.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 40;
            } else {
                typingText.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 80;
            }

            if (!isDeleting && charIndex === currentPhrase.length) {
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % currentPhrases.length;
                typeSpeed = 500;
            }
            setTimeout(typeEffect, typeSpeed);
        }
        let typeSpeed = 80;
        setTimeout(typeEffect, 1000);
    }

    // ===== COUNTER ANIMATION =====
    function animateCounters() {
        const counters = document.querySelectorAll('.counter');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const step = Math.ceil(target / (duration / 16));
            let current = 0;

            const update = () => {
                current += step;
                if (current >= target) {
                    counter.textContent = target.toLocaleString();
                    return;
                }
                counter.textContent = current.toLocaleString();
                requestAnimationFrame(update);
            };
            update();
        });
    }

    // ===== INTERSECTION OBSERVER =====
    const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                counterObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const impactSection = document.querySelector('#impact');
    if (impactSection) counterObserver.observe(impactSection);

    // ===== GALLERY FILTERS =====
    const filterBtns = document.querySelectorAll('.gallery-filter');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.5s ease';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // ===== LIGHTBOX =====
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    let currentLightboxIndex = 0;
    let lightboxImages = [];

    document.querySelectorAll('.gallery-expand').forEach((icon, index) => {
        icon.addEventListener('click', (e) => {
            e.stopPropagation();
            const item = icon.closest('.gallery-item');
            const allItems = [...document.querySelectorAll('.gallery-item')];
            currentLightboxIndex = allItems.indexOf(item);
            openLightbox(currentLightboxIndex);
        });
    });

    document.querySelectorAll('.gallery-item img').forEach(img => {
        img.addEventListener('click', function() {
            const item = this.closest('.gallery-item');
            const allItems = [...document.querySelectorAll('.gallery-item')];
            currentLightboxIndex = allItems.indexOf(item);
            openLightbox(currentLightboxIndex);
        });
    });

    function openLightbox(index) {
        const visibleItems = [...document.querySelectorAll('.gallery-item')].filter(
            item => item.style.display !== 'none'
        );
        const sourceItems = visibleItems.length > 0 ? visibleItems : [...document.querySelectorAll('.gallery-item')];
        lightboxImages = sourceItems;

        const target = sourceItems[index];
        if (!target) return;

        const img = target.querySelector('img');
        const title = target.querySelector('.gallery-overlay h4')?.textContent || '';
        const desc = target.querySelector('.gallery-overlay p')?.textContent || '';

        lightboxImg.src = img.src;
        lightboxCaption.innerHTML = `<strong>${title}</strong> — ${desc}`;
        currentLightboxIndex = index;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function navigateLightbox(direction) {
        if (lightboxImages.length === 0) return;
        const newIndex = currentLightboxIndex + direction;
        if (newIndex < 0 || newIndex >= lightboxImages.length) return;
        openLightbox(newIndex);
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
    if (lightboxNext) lightboxNext.addEventListener('click', () => navigateLightbox(1));

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navigateLightbox(-1);
        if (e.key === 'ArrowRight') navigateLightbox(1);
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // ===== PRODUCT QUICK VIEW MODAL =====
    const productModal = document.getElementById('productModal');
    const modalClose = document.querySelector('.modal-close');
    const modalOverlay = document.querySelector('.modal-overlay');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalBadge = document.getElementById('modalBadge');
    const modalBenefits = document.getElementById('modalBenefits');
    const modalProductImg = document.getElementById('modalProductImg');

    const productData = {
        'Liquid Bio Fertilizer': {
            badge: 'Best Seller',
            desc: 'Mbolea ya maji yenye vijidudu hai inayoongeza rutuba ya udongo na kuchochea ukuaji wa mimea. Inafaa kwa mahindi, mbogamboga, na mazao yote.',
            benefits: ['Rapid absorption by plants', '40% more yield guaranteed', 'Easy foliar application', 'Safe for all crop types'],
            img: 'assets/mahindi.jpg'
        },
        'Soil Microbial Activator': {
            badge: 'New',
            desc: 'Kichocheo cha vijidudu hai kinachorejesha afya ya udongo na kuongeza rutuba ya asili. Inafaa kwa maboga na mazao ya matunda.',
            benefits: ['Restores natural soil health', 'Reduces chemical fertilizer need', 'Long-term soil fertility', 'Improves water retention'],
            img: 'assets/maboga.jpg'
        },
        'Natural Pest Control': {
            badge: 'Organic',
            desc: 'Dawa ya asili ya kuudhibiti wadudu na magonjwa ya mimea bila kutumia kemikali hatari. Salama kwa bamia na mazao yote.',
            benefits: ['100% natural ingredients', 'Safe for crops and consumers', 'Eco-friendly formula', 'No chemical residue'],
            img: 'assets/bamia.jpg'
        },
        'Plant Growth Booster': {
            badge: 'Popular',
            desc: 'Kichocheo cha ukuaji cha asili kinachoongeza mavuno na kuboresha ubora wa mazao. Inafaa kwa passion fruits na matunda mengine.',
            benefits: ['Faster plant growth', 'Higher quality yield', 'Drought resistance', 'Stronger root system'],
            img: 'assets/passion.jpg'
        }
    };

    document.querySelectorAll('.quick-view-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const productName = btn.getAttribute('data-product');
            const data = productData[productName];

            if (data) {
                modalTitle.textContent = productName;
                modalDesc.textContent = data.desc;
                modalBadge.textContent = data.badge;
                modalBenefits.innerHTML = data.benefits.map(b => `<span><i class="fas fa-check-circle"></i> ${b}</span>`).join('');
                modalProductImg.src = data.img;
                productModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    if (modalClose) modalClose.addEventListener('click', () => {
        productModal.classList.remove('active');
        document.body.style.overflow = '';
    });

    if (modalOverlay) modalOverlay.addEventListener('click', () => {
        productModal.classList.remove('active');
        document.body.style.overflow = '';
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && productModal.classList.contains('active')) {
            productModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // ===== SOIL HEALTH GAUGE =====
    const canvas = document.getElementById('soilGauge');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        const somSlider = document.getElementById('somSlider');
        const moistSlider = document.getElementById('moistSlider');
        const microSlider = document.getElementById('microSlider');
        const gaugeScore = document.getElementById('gaugeScore');
        const gaugeLabel = document.getElementById('gaugeLabel');
        const gaugeRec = document.getElementById('gaugeRec');
        const somVal = document.getElementById('somVal');
        const moistVal = document.getElementById('moistVal');
        const microVal = document.getElementById('microVal');

        function updateGauge() {
            const som = parseInt(somSlider.value);
            const moist = parseInt(moistSlider.value);
            const micro = parseInt(microSlider.value);
            const score = Math.round((som + moist + micro) / 3);
            const lang = document.documentElement.getAttribute('data-lang') || 'en';

            // Update labels
            somVal.textContent = som < 33 ? (lang === 'en' ? 'Low' : 'Chini') : som < 66 ? (lang === 'en' ? 'Medium' : 'Wastani') : (lang === 'en' ? 'High' : 'Juu');
            moistVal.textContent = moist < 33 ? (lang === 'en' ? 'Low' : 'Chini') : moist < 66 ? (lang === 'en' ? 'Medium' : 'Wastani') : (lang === 'en' ? 'High' : 'Juu');
            microVal.textContent = micro < 33 ? (lang === 'en' ? 'Low' : 'Chini') : micro < 66 ? (lang === 'en' ? 'Medium' : 'Wastani') : (lang === 'en' ? 'High' : 'Juu');

            gaugeScore.textContent = score;

            let label, rec, color;
            if (score < 33) {
                label = lang === 'en' ? 'Needs Improvement' : 'Inahitaji Kuboreshwa';
                rec = lang === 'en' ? 'Try our Soil Microbial Activator' : 'Jaribu Kichocheo chetu cha Udongo';
                color = '#e63946';
            } else if (score < 50) {
                label = lang === 'en' ? 'Fair' : 'Wastani';
                rec = lang === 'en' ? 'Use Liquid Bio Fertilizer for better results' : 'Tumia Mbolea ya Maji kwa matokeo bora';
                color = '#f4a261';
            } else if (score < 66) {
                label = lang === 'en' ? 'Good' : 'Nzuri';
                rec = lang === 'en' ? 'Maintain with Plant Growth Booster' : 'Dumisha kwa Kichocheo cha Ukuaji';
                color = '#52b788';
            } else if (score < 80) {
                label = lang === 'en' ? 'Very Good' : 'Nzuri Sana';
                rec = lang === 'en' ? 'Keep up the great farming practices!' : 'Endelea na mazoea mazuri ya kilimo!';
                color = '#2d6a4f';
            } else {
                label = lang === 'en' ? 'Excellent!' : 'Bora Kabisa!';
                rec = lang === 'en' ? 'Your soil is thriving! Share your success!' : 'Udongo wako unastawi! Shiriki mafanikio yako!';
                color = '#1b4332';
            }

            gaugeLabel.textContent = label;
            gaugeLabel.style.color = color;
            gaugeRec.innerHTML = `<i class="fas fa-leaf"></i> ${rec}`;

            drawGauge(score, color);
        }

        function drawGauge(score, color) {
            const w = canvas.width;
            const h = canvas.height;
            const cx = w / 2;
            const cy = h / 2 + 10;
            const radius = 100;
            const lineWidth = 20;

            ctx.clearRect(0, 0, w, h);

            ctx.beginPath();
            ctx.arc(cx, cy, radius, Math.PI * 0.75, Math.PI * 2.25);
            ctx.strokeStyle = 'rgba(255,255,255,0.15)';
            ctx.lineWidth = lineWidth;
            ctx.lineCap = 'round';
            ctx.stroke();

            const endAngle = Math.PI * 0.75 + (Math.PI * 1.5) * (score / 100);
            ctx.beginPath();
            ctx.arc(cx, cy, radius, Math.PI * 0.75, endAngle);
            ctx.strokeStyle = color;
            ctx.lineWidth = lineWidth;
            ctx.lineCap = 'round';
            ctx.stroke();

            ctx.shadowColor = color;
            ctx.shadowBlur = 15;
            ctx.beginPath();
            ctx.arc(cx, cy, radius, Math.PI * 0.75, endAngle);
            ctx.stroke();
            ctx.shadowBlur = 0;

            for (let i = 0; i <= 10; i++) {
                const tickAngle = Math.PI * 0.75 + (Math.PI * 1.5) * (i / 10);
                const tickLen = i === 0 || i === 10 ? 8 : 4;
                const innerR = radius - lineWidth / 2 - tickLen;
                const outerR = radius - lineWidth / 2 + 2;

                ctx.beginPath();
                ctx.moveTo(cx + innerR * Math.cos(tickAngle), cy + innerR * Math.sin(tickAngle));
                ctx.lineTo(cx + outerR * Math.cos(tickAngle), cy + outerR * Math.sin(tickAngle));
                ctx.strokeStyle = 'rgba(255,255,255,0.3)';
                ctx.lineWidth = 1.5;
                ctx.stroke();
            }
        }

        somSlider.addEventListener('input', updateGauge);
        moistSlider.addEventListener('input', updateGauge);
        microSlider.addEventListener('input', updateGauge);

        updateGauge();
    }

    // ===== FARMER CAROUSEL =====
    const track = document.getElementById('carouselTrack');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');
    const dotsContainer = document.getElementById('carouselDots');

    if (track && dotsContainer) {
        const slides = track.querySelectorAll('.carousel-slide');
        let currentSlide = 0;

        slides.forEach((_, i) => {
            const dot = document.createElement('span');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        });

        const dots = dotsContainer.querySelectorAll('span');

        function goToSlide(index) {
            if (index < 0) index = slides.length - 1;
            if (index >= slides.length) index = 0;
            currentSlide = index;
            track.style.transform = `translateX(-${currentSlide * 100}%)`;
            dots.forEach(d => d.classList.remove('active'));
            dots[currentSlide].classList.add('active');
        }

        if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
        if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

        let carouselInterval = setInterval(() => goToSlide(currentSlide + 1), 5000);

        const container = document.querySelector('.carousel-container');
        if (container) {
            container.addEventListener('mouseenter', () => clearInterval(carouselInterval));
            container.addEventListener('mouseleave', () => {
                carouselInterval = setInterval(() => goToSlide(currentSlide + 1), 5000);
            });
        }
    }

    // ===== FAQ ACCORDION =====
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const item = question.closest('.faq-item');
            const isActive = item.classList.contains('active');

            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));

            if (!isActive) item.classList.add('active');
        });
    });

    // ===== VIDEO PLAYER =====
    document.querySelectorAll('.video-wrapper').forEach(wrapper => {
        const video = wrapper.querySelector('video');
        const btn = wrapper.querySelector('.video-play-btn');
        if (!video) return;

        wrapper.addEventListener('click', () => {
            if (video.paused) {
                document.querySelectorAll('.video-player').forEach(v => {
                    if (v !== video) { v.pause(); v.closest('.video-wrapper').classList.remove('playing'); }
                });
                video.play();
                wrapper.classList.add('playing');
                if (btn) btn.innerHTML = '<i class="fas fa-pause"></i>';
            } else {
                video.pause();
                wrapper.classList.remove('playing');
                if (btn) btn.innerHTML = '<i class="fas fa-play"></i>';
            }
        });

        video.addEventListener('ended', () => {
            wrapper.classList.remove('playing');
            if (btn) btn.innerHTML = '<i class="fas fa-play"></i>';
        });
    });

    // ===== CONTACT FORM =====
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            const lang = document.documentElement.getAttribute('data-lang') || 'en';
            btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${lang === 'en' ? 'Sending...' : 'Inatuma...'}`;
            btn.disabled = true;

            setTimeout(() => {
                btn.innerHTML = `<i class="fas fa-check-circle"></i> ${lang === 'en' ? 'Message Sent!' : 'Ujumbe Umetumwa!'}`;
                btn.style.background = '#52b788';

                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                    btn.style.background = '';
                    contactForm.reset();
                }, 3000);
            }, 2000);
        });
    }

    // ===== NEWSLETTER FORM =====
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => e.preventDefault());
        const newsBtn = newsletterForm.querySelector('button');
        const newsInput = newsletterForm.querySelector('input');
        if (newsBtn && newsInput) {
            newsBtn.addEventListener('click', () => {
                if (newsInput.value.trim()) {
                    newsBtn.innerHTML = '<i class="fas fa-check"></i>';
                    setTimeout(() => {
                        newsBtn.innerHTML = '<i class="fas fa-arrow-right"></i>';
                        newsInput.value = '';
                    }, 2000);
                }
            });
        }
    }

    // ===== SMOOTH SCROLL =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // ===== PARALLAX HERO =====
    window.addEventListener('scroll', () => {
        const hero = document.querySelector('#hero .hero-content');
        if (hero && window.scrollY < window.innerHeight) {
            hero.style.transform = `translateY(${window.scrollY * 0.3}px)`;
            hero.style.opacity = 1 - (window.scrollY / window.innerHeight) * 0.5;
        }
    });

    // ===== CONSOLE BRANDING =====
    console.log('%c AMAZING AGRICULTURAL SOLUTIONS LIMITED ',
        'background: #2d6a4f; color: #ffd60a; font-size: 1.2rem; font-weight: bold; padding: 8px 16px; border-radius: 4px;');
    console.log('%c For Better Life of the World. ',
        'background: #1b4332; color: #fff; font-size: 0.9rem; padding: 6px 12px; border-radius: 4px;');
});
