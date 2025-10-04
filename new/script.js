// ASTRA - Interactive Asteroid Defense Website
// Main JavaScript file for all interactions and animations

// Comprehensive translations object
const translations = {
    en: {
        intro: {
            title: "Across ages, falling worlds have reshaped our own — and reminded us how fragile and extraordinary life is.",
            subtitle: "This is our moment. Are you ready to stand for Earth?",
            startButton: "🚀 Begin the Mission"
        },
        pastImpacts: {
            title: "When the Sky Spoke: Impacts That Changed History",
            continueButton: "Continue to Current Threats →",
            chelyabinsk: {
                title: "Chelyabinsk (2013)",
                energy: "500 kilotons TNT",
                result: "1,200 injuries + broken windows"
            },
            tunguska: {
                title: "Tunguska (1908)",
                energy: "10-15 megatons TNT",
                result: "2,000 km² forest destroyed"
            },
            chicxulub: {
                title: "Chicxulub (65 MYA)",
                energy: "Hundreds of millions of megatons",
                result: "Dinosaur extinction"
            }
        },
        neoData: {
            title: "On the Radar: Near‑Earth Objects Approaching",
            small: {
                title: "Small (~football field)",
                description: "Local damage potential",
                threat: "Threat Level: Low"
            },
            medium: {
                title: "Medium (~300 m)",
                description: "Regional damage potential",
                threat: "Threat Level: Medium"
            },
            large: {
                title: "Large (~1 km+)",
                description: "Global threat potential",
                threat: "Threat Level: High"
            },
            featured: {
                title: "Featured: Apophis 2029",
                approach: "Close Approach:",
                probability: "Impact Probability:",
                selectButton: "Select for Defense Simulation"
            }
        },
        defenseOptions: {
            title: "Choose Your Shield for Earth",
            subtitle: "Every choice can bend a destiny. How will you protect home?",
            nuclear: {
                title: "Nuclear Missile",
                description: "High-energy explosive device",
                bestFor: "Best for:",
                bestForValue: "Small objects",
                tooltip: "Effective for fragmenting smaller asteroids, but may create multiple dangerous fragments for larger objects."
            },
            kinetic: {
                title: "Kinetic Impact",
                description: "Spacecraft collision to alter orbit",
                bestFor: "Best for:",
                bestForValue: "Medium to large objects",
                tooltip: "Changes asteroid's trajectory through momentum transfer. Requires early detection and precise timing."
            },
            laser: {
                title: "Space Laser",
                description: "Focused energy beam",
                status: "Status:",
                statusValue: "Future concept",
                tooltip: "Theoretical method using concentrated laser energy to vaporize surface material and create thrust."
            }
        },
        simulationOutcome: {
            title: "Mission Outcome",
            summaryTitle: "What Your Decision Achieved",
            asteroid: "Asteroid:",
            methodUsed: "Method Used:",
            outcome: "Outcome:",
            continueButton: "Continue to Knowledge Check →"
        },
        quiz: {
            title: "Your Awareness Matters",
            question: "Which mission first proved we can change an asteroid’s orbit (2022)?",
            options: {
                dart: "DART",
                apollo: "Apollo",
                orion: "Orion"
            },
            correctAnswer: "✅ Correct! DART successfully changed the orbit of Dimorphos in 2022, proving that kinetic impact can be used to deflect asteroids.",
            incorrectAnswer: "❌ The correct answer is DART. The Double Asteroid Redirection Test was the first real test of planetary defense technology."
        },
        finale: {
            mainText: "From data to decision — from fear to protection.",
            subText: "Together, we turn courage into a safer tomorrow.",
            shareButton: "🌍 Share Your Mission",
            learnMoreButton: "📚 Explore More",
            badgeTitle: "Defender of Earth",
            badgeText: "I helped protect our world from"
        },
        common: {
            size: "Size:",
            speed: "Speed:",
            energy: "Energy:",
            result: "Result:",
            back: "← Back"
        }
    },
    ar: {
        intro: {
            title: "عبر القرون، كانت السماء تُسقط عوالم تغيّر عالمنا — لتذكرنا كم أن الحياة ثمينة ومذهلة.",
            subtitle: "هذه لحظتنا. هل أنت مستعد أن تقف من أجل الأرض؟",
            startButton: "🚀 ابدأ المهمة"
        },
        pastImpacts: {
            title: "حين تحدّثت السماء: تأثيرات غيّرت مسار التاريخ",
            continueButton: "← متابعة إلى التهديدات الحالية",
            chelyabinsk: {
                title: "تشيليابينسك (2013)",
                energy: "500 كيلوطن من مادة تي إن تي",
                result: "1,200 إصابة + نوافذ محطمة"
            },
            tunguska: {
                title: "تونغوسكا (1908)",
                energy: "10-15 ميجاطن من مادة تي إن تي",
                result: "2,000 كم² من الغابات المدمرة"
            },
            chicxulub: {
                title: "تشيكسولوب (65 مليون سنة)",
                energy: "مئات الملايين من الميجاطن",
                result: "انقراض الديناصورات"
            }
        },
        neoData: {
            title: "على الرادار: أجرام تقترب من أرضنا",
            small: {
                title: "صغير (~حجم ملعب كرة القدم)",
                description: "إمكانية ضرر محلي",
                threat: "مستوى التهديد: منخفض"
            },
            medium: {
                title: "متوسط (~300 متر)",
                description: "إمكانية ضرر إقليمي",
                threat: "مستوى التهديد: متوسط"
            },
            large: {
                title: "كبير (~1 كم+)",
                description: "إمكانية تهديد عالمي",
                threat: "مستوى التهديد: عالي"
            },
            featured: {
                title: "مميز: أبوفيس 2029",
                approach: "الاقتراب الوثيق:",
                probability: "احتمالية التصادم:",
                selectButton: "اختر لمحاكاة الدفاع"
            }
        },
        defenseOptions: {
            title: "اختر درع الأرض",
            subtitle: "كل قرار قد يغيّر المصير. كيف ستحمي موطنك؟",
            nuclear: {
                title: "صاروخ نووي",
                description: "جهاز متفجر عالي الطاقة",
                bestFor: "الأفضل لـ:",
                bestForValue: "الأجرام الصغيرة",
                tooltip: "فعال لتفتيت الكويكبات الصغيرة، لكن قد ينتج شظايا خطيرة متعددة للأجرام الكبيرة."
            },
            kinetic: {
                title: "التصادم الحركي",
                description: "اصطدام مركبة فضائية لتغيير المدار",
                bestFor: "الأفضل لـ:",
                bestForValue: "الأجرام المتوسطة إلى الكبيرة",
                tooltip: "يغير مسار الكويكب من خلال نقل الزخم. يتطلب اكتشافاً مبكراً وتوقيتاً دقيقاً."
            },
            laser: {
                title: "ليزر فضائي",
                description: "شعاع طاقة مركز",
                status: "الحالة:",
                statusValue: "مفهوم مستقبلي",
                tooltip: "طريقة نظرية تستخدم طاقة الليزر المركزة لتبخير المواد السطحية وإنتاج دفع."
            }
        },
        simulationOutcome: {
            title: "حصاد المهمة",
            summaryTitle: "ماذا حقق قرارك؟",
            asteroid: "الكويكب:",
            methodUsed: "الطريقة المستخدمة:",
            outcome: "النتيجة:",
            continueButton: "← متابعة إلى فحص المعرفة"
        },
        quiz: {
            title: "وعيُك يصنع الفرق",
            question: "ما اسم أول مهمة أثبتت قدرتنا على تغيير مدار كويكب (2022)؟",
            options: {
                dart: "دارت",
                apollo: "أبولو",
                orion: "أوريون"
            },
            correctAnswer: "✅ صحيح! نجحت مهمة دارت في تغيير مدار ديمورفوس في عام 2022، مما أثبت أن التصادم الحركي يمكن استخدامه لانحراف الكويكبات.",
            incorrectAnswer: "❌ الإجابة الصحيحة هي دارت. اختبار إعادة توجيه الكويكب المزدوج كان أول اختبار حقيقي لتكنولوجيا الدفاع الكوكبي."
        },
        finale: {
            mainText: "من المعلومة إلى القرار — من الخوف إلى الحماية.",
            subText: "معاً، نحوّل الشجاعة إلى غدٍ أكثر أماناً.",
            shareButton: "🌍 شارك مهمتك",
            learnMoreButton: "📚 استكشف المزيد",
            badgeTitle: "حارس الأرض",
            badgeText: "ساهمتُ في حماية عالمنا من"
        },
        common: {
            size: "الحجم:",
            speed: "السرعة:",
            energy: "الطاقة:",
            result: "النتيجة:",
            back: "عودة ←"
        }
    }
};

class AstraApp {
    constructor() {
        this.currentSection = 'intro';
        this.selectedAsteroid = null;
        this.selectedDefense = null;
        this.audioEnabled = false;
        this.sounds = {};
        this.currentLanguage = 'en';
        
        this.init();
    }

    init() {
        try {
            this.setupEventListeners();
            this.initializeAudio();
            this.updateLanguage(); // Initialize language system
            this.startIntroSequence();
            this.setupOrbitalCanvas();
            this.createParticleEffects();
            // Start cinematic sky for the intro section
            this._stopIntroSky?.();
            this._stopIntroSky = this.startSectionSky('intro', 'intro-stars', { moon: false });
        } catch (error) {
            console.error('ASTRA initialization error:', error);
        }
    }

    setupEventListeners() {
        // Language control
        const langBtn = document.getElementById('language-toggle');
        if (langBtn) {
            langBtn.addEventListener('click', () => {
                this.toggleLanguage();
            });
        }

        // Audio control
        const audioBtn = document.getElementById('audio-toggle');
        if (audioBtn) {
            audioBtn.addEventListener('click', () => {
                this.toggleAudio();
            });
        }

        // Start challenge button
        const startBtn = document.getElementById('start-challenge');
        if (startBtn) {
            startBtn.addEventListener('click', () => {
                this.transitionToSection('past-impacts');
            });
        }

        // Back button
        const backBtn = document.getElementById('back-button');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                this.goBack();
            });
        }

        // Next section buttons
        document.querySelectorAll('.next-section-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const target = e.currentTarget.dataset.target;
                if (target) {
                    this.transitionToSection(target);
                }
            });
        });

        // Impact cards
        document.querySelectorAll('.impact-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const impact = e.currentTarget.dataset.impact;
                if (impact) {
                    this.showImpactVisualization(impact);
                }
            });
        });

        // NEO categories
        document.querySelectorAll('.neo-category').forEach(category => {
            category.addEventListener('click', (e) => {
                const categoryType = e.currentTarget.dataset.category;
                this.selectNEOCategory(categoryType);
            });
        });

        // Asteroid selection
        document.querySelector('.select-asteroid-btn').addEventListener('click', (e) => {
            const asteroid = e.target.dataset.asteroid;
            this.selectedAsteroid = asteroid;
            this.transitionToSection('defense-options');
        });

        // Defense methods
        document.querySelectorAll('.defense-method').forEach(method => {
            method.addEventListener('click', (e) => {
                const defenseType = e.currentTarget.dataset.method;
                this.selectDefenseMethod(defenseType);
            });
        });

        // Quiz options
        document.querySelectorAll('.quiz-option').forEach(option => {
            option.addEventListener('click', (e) => {
                const answer = e.target.dataset.answer;
                this.handleQuizAnswer(answer);
            });
        });

        // Finale buttons
        document.getElementById('share-achievement').addEventListener('click', () => {
            this.shareAchievement();
        });

        document.getElementById('learn-more').addEventListener('click', () => {
            this.learnMore();
        });

        // Popup close
        document.querySelector('.close-popup').addEventListener('click', () => {
            this.closePopup();
        });

        // Close popup on overlay click
        document.getElementById('impact-popup').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) {
                this.closePopup();
            }
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closePopup();
            }
        });
    }

    goBack() {
        // Determine previous section in the flow
        const order = ['intro','past-impacts','neo-data','defense-options','simulation-outcome','quiz','finale'];
        const idx = order.indexOf(this.currentSection);
        const prev = idx > 0 ? order[idx - 1] : 'intro';
        if (prev === this.currentSection) return;
        this.transitionToSection(prev);
    }

    initializeAudio() {
        // Initialize audio context and load sounds
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // For demo purposes, we'll simulate audio loading
        this.sounds = {
            ambient: document.getElementById('ambient-space'),
            explosion: null,
            success: null,
            rocket: null
        };
    }

    toggleLanguage() {
        this.currentLanguage = this.currentLanguage === 'en' ? 'ar' : 'en';
        this.updateLanguage();
    }

    updateLanguage() {
        const langBtn = document.getElementById('language-toggle');
        const body = document.body;
        
        // Update language button
        if (this.currentLanguage === 'ar') {
            langBtn.querySelector('.flag').textContent = '🇪🇬';
            langBtn.querySelector('.lang-text').textContent = 'العربية';
            langBtn.dataset.lang = 'ar';
            body.setAttribute('lang', 'ar');
        } else {
            langBtn.querySelector('.flag').textContent = '🇺🇸';
            langBtn.querySelector('.lang-text').textContent = 'English';
            langBtn.dataset.lang = 'en';
            body.setAttribute('lang', 'en');
        }
        
        // Update all translatable elements
        this.updateTranslatableElements();
    }

    updateTranslatableElements() {
        const elements = document.querySelectorAll('[data-translate]');
        const currentTranslations = translations[this.currentLanguage];
        
        elements.forEach(element => {
            const key = element.dataset.translate;
            const translation = this.getNestedTranslation(currentTranslations, key);
            
            if (translation) {
                element.textContent = translation;
            }
        });
    }

    getNestedTranslation(obj, path) {
        return path.split('.').reduce((current, key) => current && current[key], obj);
    }

    toggleAudio() {
        this.audioEnabled = !this.audioEnabled;
        const btn = document.getElementById('audio-toggle');
        
        if (this.audioEnabled) {
            btn.textContent = '🔊';
            if (this.sounds.ambient) {
                this.sounds.ambient.play().catch(e => console.log('Audio play failed:', e));
            }
        } else {
            btn.textContent = '🔇';
            if (this.sounds.ambient) {
                this.sounds.ambient.pause();
            }
        }
    }

    startIntroSequence() {
        // Animate intro text with delays
        const fadeElements = document.querySelectorAll('.fade-in-text');
        fadeElements.forEach(element => {
            const delay = parseInt(element.dataset.delay) || 0;
            setTimeout(() => {
                element.style.animation = 'fadeInUp 1s ease forwards';
            }, delay);
        });
    }

    transitionToSection(targetSection) {
        // Smooth transition between sections
        const currentSectionEl = document.querySelector('.section.active');
        const targetSectionEl = document.getElementById(targetSection);

        if (!targetSectionEl) return;

        // Fade out current section
        currentSectionEl.style.opacity = '0';
        
        // Stop defense stars if leaving the defense section
        if (this.currentSection === 'defense-options' && this._defenseStarsStop) {
            this._defenseStarsStop();
            this._defenseStarsStop = null;
        }
        // Stop other skies when leaving their sections
        if (this.currentSection === 'past-impacts' && this._stopImpactsSky) {
            this._stopImpactsSky();
            this._stopImpactsSky = null;
        }
        if (this.currentSection === 'finale' && this._stopFinaleSky) {
            this._stopFinaleSky();
            this._stopFinaleSky = null;
        }

        setTimeout(() => {
            currentSectionEl.classList.remove('active');
            targetSectionEl.classList.add('active');
            targetSectionEl.style.opacity = '0';
            
            // Fade in new section
            setTimeout(() => {
                targetSectionEl.style.opacity = '1';
                this.currentSection = targetSection;
                this.onSectionChange(targetSection);
                // Start/stop skies based on section after transition
                if (targetSection === 'intro') {
                    this._stopIntroSky?.();
                    this._stopIntroSky = this.startSectionSky('intro', 'intro-stars', { moon: false });
                }
            }, 50);
        }, 300);
    }

    onSectionChange(section) {
        // Handle section-specific initialization
        switch (section) {
            case 'past-impacts':
                this.animateImpactCards();
                // start subtle galaxy sky in impacts
                this._stopImpactsSky?.();
                this._stopImpactsSky = this.startSectionSky('past-impacts', 'impacts-stars', { moon: false });
                break;
            case 'neo-data':
                this.startOrbitalAnimations();
                break;
            case 'defense-options':
                this.animateDefenseMethods();
                this.startDefenseStars();
                break;
            case 'simulation-outcome':
                this.runSimulation();
                break;
            case 'quiz':
                this.resetQuiz();
                break;
            case 'finale':
                this.showFinale();
                // start cinematic finale sky
                this._stopFinaleSky?.();
                this._stopFinaleSky = this.startSectionSky('finale', 'finale-stars', { moon: true });
                break;
        }
    }

    animateImpactCards() {
        const cards = document.querySelectorAll('.impact-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 200);
        });
    }

    // Animated starfield for Defense Options section
    startDefenseStars() {
        const canvas = document.getElementById('defense-stars');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');

        const resize = () => {
            canvas.width = canvas.clientWidth;
            canvas.height = canvas.clientHeight;
        };
        resize();

        // Build multi-layer starfield for depth and parallax
        const buildLayer = (count, speed, sizeMin, sizeMax) => new Array(count).fill(0).map(() => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * (sizeMax - sizeMin) + sizeMin,
            speed,
            twinkle: Math.random() * Math.PI * 2,
            hue: 200 + Math.random() * 40, // cool white-blue stars
            sat: 10 + Math.random() * 20
        }));

        const densityBase = (canvas.width * canvas.height) / 22000;
        const layers = [
            { stars: buildLayer(Math.max(60, densityBase * 0.6 | 0), 0.1, 0.6, 1.2) },
            { stars: buildLayer(Math.max(90, densityBase * 1.0 | 0), 0.2, 0.8, 1.6) },
            { stars: buildLayer(Math.max(70, densityBase * 0.8 | 0), 0.35, 1.0, 2.0) }
        ];

        // Meteors (occasional natural streaks)
        const meteors = [];

        // Earth limb and shield pulse state
        let pulse = 0;
        let running = true;

        this.defenseStars = { canvas, ctx, layers, meteors };
        this._defenseStarsStop = () => { running = false; };

        const spawnMeteor = (forced = false) => {
            if (!forced && Math.random() < 0.985) return;
            meteors.push({
                x: Math.random() * canvas.width,
                y: Math.random() * (canvas.height * 0.5),
                vx: -(3 + Math.random() * 2),
                vy: -(0.5 + Math.random()),
                life: 60 + Math.random() * 30,
                color: forced ? 'rgba(0,255,136,0.9)' : 'rgba(255,255,255,0.8)'
            });
        };

        // Attach hover triggers to defense methods for an interceptor streak and shield pulse
        const methods = document.querySelectorAll('.defense-method');
        const onEnter = () => { this.triggerShieldPulse(); this.spawnInterceptor?.(); };
        methods.forEach(m => m.addEventListener('mouseenter', onEnter));

        window.addEventListener('resize', resize);

        const drawEarthLimbAndShield = () => {
            const radius = Math.max(canvas.width, canvas.height) * 0.65;
            const cx = canvas.width + radius * 0.2;
            const cy = canvas.height + radius * 0.1;

            // Earth limb gradient
            const grad = ctx.createRadialGradient(cx, cy, radius * 0.2, cx, cy, radius);
            grad.addColorStop(0, 'rgba(0, 160, 255, 0.25)');
            grad.addColorStop(0.4, 'rgba(0, 120, 220, 0.18)');
            grad.addColorStop(0.7, 'rgba(0, 60, 120, 0.08)');
            grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            ctx.fill();

            // Protective shield arc pulse
            pulse += 0.03;
            const alpha = 0.25 + 0.15 * Math.sin(pulse);
            ctx.strokeStyle = `rgba(0,255,136,${alpha})`;
            ctx.lineWidth = 3 + 2 * Math.sin(pulse * 1.5);
            ctx.beginPath();
            // Draw only the visible top-left arc
            ctx.arc(cx, cy, radius * 0.82, Math.PI * 1.05, Math.PI * 1.35);
            ctx.stroke();
        };

        const drawStars = (time) => {
            layers.forEach((layer, li) => {
                layer.stars.forEach(s => {
                    s.x -= s.speed; // drift towards left for parallax
                    if (s.x < 0) s.x = canvas.width;

                    // twinkle
                    s.twinkle += 0.015 + li * 0.005;
                    const tw = 0.7 + 0.3 * Math.sin(s.twinkle);
                    const lum = 75 + tw * 180;
                    ctx.fillStyle = `hsl(${s.hue}, ${s.sat}%, ${lum}%)`;
                    ctx.beginPath();
                    ctx.arc(s.x, s.y, s.r * (0.7 + tw * 0.6), 0, Math.PI * 2);
                    ctx.fill();
                });
            });
        };

        const drawMeteors = () => {
            for (let i = meteors.length - 1; i >= 0; i--) {
                const m = meteors[i];
                m.x += m.vx;
                m.y += m.vy;
                m.life -= 1;

                // trail
                ctx.strokeStyle = m.color;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(m.x, m.y);
                ctx.lineTo(m.x - m.vx * 6, m.y - m.vy * 6);
                ctx.stroke();

                if (m.life <= 0 || m.x < -100 || m.y < -100) {
                    meteors.splice(i, 1);
                }
            }
        };


        // Expose an interceptor generator for UI interactions
        this.spawnInterceptor = () => spawnMeteor(true);
        this.triggerShieldPulse = () => { pulse += Math.PI / 2; };

        const animate = (time) => {
            if (!running) return;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            // deep space gradient background
            const space = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
            space.addColorStop(0, '#0b1020');
            space.addColorStop(1, '#06080f');
            ctx.fillStyle = space;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            drawStars(time);
            drawMeteors();
            drawEarthLimbAndShield();

            // sporadic natural meteor
            spawnMeteor(false);

            requestAnimationFrame(animate);
        };

        animate(0);
    }

    showImpactVisualization(impactType) {
        const popup = document.getElementById('impact-popup');
        const title = document.getElementById('popup-title');
        const mapEl = document.getElementById('impact-map');
        const animationEl = document.getElementById('impact-animation');
        const detailsEl = document.getElementById('impact-details');

        const impactData = {
            chelyabinsk: {
                title: 'Chelyabinsk Impact (2013)',
                map: 'Russia - Chelyabinsk Oblast',
                animation: 'Airburst explosion at 30 km altitude',
                details: 'The meteor exploded in the atmosphere, creating a shockwave that damaged over 7,000 buildings and injured more than 1,200 people.'
            },
            tunguska: {
                title: 'Tunguska Event (1908)',
                map: 'Siberia - Remote forest region',
                animation: 'Massive airburst flattening 2,000 km² of forest',
                details: 'The largest impact event in recorded history, flattening an estimated 80 million trees across 2,150 square kilometers.'
            },
            chicxulub: {
                title: 'Chicxulub Impact (65 MYA)',
                map: 'Yucatan Peninsula - Mexico',
                animation: 'Crater formation and global devastation',
                details: 'Created a 150-kilometer crater and led to the extinction of non-avian dinosaurs, fundamentally changing life on Earth.'
            }
        };

        const data = impactData[impactType];
        if (!data) return;

        title.textContent = data.title;
        mapEl.innerHTML = `<div class="map-placeholder">📍 ${data.map}</div>`;
        animationEl.innerHTML = `<div class="animation-placeholder">💥 ${data.animation}</div>`;
        detailsEl.innerHTML = `<p>${data.details}</p>`;

        popup.classList.add('show');
        
        // Animate popup content
        setTimeout(() => {
            this.animateExplosion(animationEl);
        }, 500);
    }

    animateExplosion(container) {
        // Create explosion animation
        const explosion = document.createElement('div');
        explosion.className = 'explosion-effect';
        explosion.style.cssText = `
            width: 100px;
            height: 100px;
            background: radial-gradient(circle, #ff6b6b 0%, #ff4444 50%, transparent 100%);
            border-radius: 50%;
            animation: explode 2s ease-out infinite;
            margin: 0 auto;
        `;
        
        // Add explosion keyframes dynamically
        if (!document.getElementById('explosion-styles')) {
            const style = document.createElement('style');
            style.id = 'explosion-styles';
            style.textContent = `
                @keyframes explode {
                    0% { transform: scale(0); opacity: 1; }
                    50% { transform: scale(2); opacity: 0.8; }
                    100% { transform: scale(4); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
        
        container.appendChild(explosion);
    }

    closePopup() {
        document.getElementById('impact-popup').classList.remove('show');
    }

    selectNEOCategory(category) {
        // Highlight selected category
        document.querySelectorAll('.neo-category').forEach(cat => {
            cat.classList.remove('selected');
        });
        
        const selectedCategory = document.querySelector(`[data-category="${category}"]`);
        selectedCategory.classList.add('selected');
        
        // Update featured asteroid based on category
        this.updateFeaturedAsteroid(category);
    }

    updateFeaturedAsteroid(category) {
        const asteroidData = {
            small: {
                name: 'Small NEO Example',
                size: '~50 m',
                speed: '20 km/s',
                approach: '2025',
                probability: '<0.1%'
            },
            medium: {
                name: 'Apophis 2029',
                size: '~370 m',
                speed: '30 km/s',
                approach: '2029',
                probability: '<1%'
            },
            large: {
                name: 'Large NEO Scenario',
                size: '~1.2 km',
                speed: '25 km/s',
                approach: '2035',
                probability: '<0.01%'
            }
        };

        const data = asteroidData[category];
        const featuredSection = document.querySelector('.featured-asteroid');
        
        featuredSection.querySelector('h3').textContent = `Featured: ${data.name}`;
        
        const dataPoints = featuredSection.querySelectorAll('.data-point .value');
        dataPoints[0].textContent = data.size;
        dataPoints[1].textContent = data.speed;
        dataPoints[2].textContent = data.approach;
        dataPoints[3].textContent = data.probability;
        
        const btn = featuredSection.querySelector('.select-asteroid-btn');
        btn.dataset.asteroid = data.name.toLowerCase().replace(/\s+/g, '-');
    }

    setupOrbitalCanvas() {
        const canvas = document.getElementById('orbital-canvas');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        
        this.orbitalAnimation = {
            canvas: canvas,
            ctx: ctx,
            asteroids: [],
            running: false
        };
        
        // Create asteroid objects
        for (let i = 0; i < 5; i++) {
            this.orbitalAnimation.asteroids.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 3 + 1,
                speed: Math.random() * 0.5 + 0.2,
                angle: Math.random() * Math.PI * 2,
                orbitRadius: Math.random() * 200 + 100,
                centerX: canvas.width / 2,
                centerY: canvas.height / 2
            });
        }
    }

    // Generic cinematic sky for sections without Three.js
    startSectionSky(sectionId, canvasId, options = {}) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return () => {};
        const ctx = canvas.getContext('2d');

        const resize = () => {
            canvas.width = canvas.clientWidth;
            canvas.height = canvas.clientHeight;
        };
        resize();

        const layer = (count, speed) => new Array(count).fill(0).map(() => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 1.8 + 0.4,
            tw: Math.random() * Math.PI * 2,
            speed
        }));

        const density = (canvas.width * canvas.height) / 24000;
        const starsA = layer(Math.max(60, density | 0), 0.08);
        const starsB = layer(Math.max(90, density * 1.2 | 0), 0.16);

        let running = true;
        const stop = () => { running = false; };
        window.addEventListener('resize', resize);

        const drawHaze = () => {
            const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
            g.addColorStop(0, 'rgba(0,0,0,0)');
            g.addColorStop(1, 'rgba(0, 40, 80, 0.35)');
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        };

        const moon = options.moon;

        const animate = () => {
            if (!running) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // background gradient
            const bg = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
            bg.addColorStop(0, '#0a0f1f');
            bg.addColorStop(1, '#071019');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            const drift = arr => {
                arr.forEach(s => {
                    s.x -= s.speed;
                    if (s.x < 0) s.x = canvas.width;
                    s.tw += 0.01;
                    const a = 0.7 + 0.3 * Math.sin(s.tw);
                    ctx.fillStyle = `rgba(255,255,255,${0.7 * a})`;
                    ctx.beginPath();
                    ctx.arc(s.x, s.y, s.r * a, 0, Math.PI * 2);
                    ctx.fill();
                });
            };

            drift(starsA);
            drift(starsB);

            // optional crescent/moon-like hint
            if (moon) {
                ctx.globalCompositeOperation = 'screen';
                ctx.fillStyle = 'rgba(180,200,255,0.08)';
                ctx.beginPath();
                ctx.arc(canvas.width * 0.85, canvas.height * 0.25, 80, 0, Math.PI * 2);
                ctx.fill();
                ctx.globalCompositeOperation = 'source-over';
            }

            drawHaze();
            requestAnimationFrame(animate);
        };

        animate();
        return stop;
    }

    startOrbitalAnimations() {
        if (!this.orbitalAnimation || this.orbitalAnimation.running) return;
        
        this.orbitalAnimation.running = true;
        
        const animate = () => {
            if (!this.orbitalAnimation.running) return;
            
            const { ctx, canvas, asteroids } = this.orbitalAnimation;
            
            // Clear canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Draw orbital paths
            ctx.strokeStyle = 'rgba(0, 255, 136, 0.1)';
            ctx.lineWidth = 1;
            
            asteroids.forEach(asteroid => {
                // Draw orbit
                ctx.beginPath();
                ctx.arc(asteroid.centerX, asteroid.centerY, asteroid.orbitRadius, 0, Math.PI * 2);
                ctx.stroke();
                
                // Update position
                asteroid.angle += asteroid.speed * 0.01;
                asteroid.x = asteroid.centerX + Math.cos(asteroid.angle) * asteroid.orbitRadius;
                asteroid.y = asteroid.centerY + Math.sin(asteroid.angle) * asteroid.orbitRadius;
                
                // Draw asteroid
                ctx.fillStyle = '#00ff88';
                ctx.beginPath();
                ctx.arc(asteroid.x, asteroid.y, asteroid.radius, 0, Math.PI * 2);
                ctx.fill();
                
                // Add glow effect
                ctx.shadowColor = '#00ff88';
                ctx.shadowBlur = 10;
                ctx.fill();
                ctx.shadowBlur = 0;
            });
            
            requestAnimationFrame(animate);
        };
        
        animate();
    }

    animateDefenseMethods() {
        const methods = document.querySelectorAll('.defense-method');
        methods.forEach((method, index) => {
            method.style.opacity = '0';
            method.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                method.style.transition = 'all 0.5s ease';
                method.style.opacity = '1';
                method.style.transform = 'translateY(0)';
            }, index * 200);
        });
    }

    selectDefenseMethod(method) {
        this.selectedDefense = method;
        
        // Highlight selected method
        document.querySelectorAll('.defense-method').forEach(m => {
            m.classList.remove('selected');
        });
        
        const selectedMethod = document.querySelector(`[data-method="${method}"]`);
        selectedMethod.classList.add('selected');
        
        // Add selection styles
        if (!document.getElementById('selection-styles')) {
            const style = document.createElement('style');
            style.id = 'selection-styles';
            style.textContent = `
                .defense-method.selected {
                    border-color: #00ff88 !important;
                    background: rgba(0, 255, 136, 0.1) !important;
                    transform: translateY(-10px) scale(1.05) !important;
                }
            `;
            document.head.appendChild(style);
        }
        
        // Proceed to simulation after a delay
        setTimeout(() => {
            this.transitionToSection('simulation-outcome');
        }, 1000);
    }

    runSimulation() {
        // Update simulation data based on selections
        const asteroidName = this.selectedAsteroid || 'Apophis';
        const defenseMethod = this.selectedDefense || 'kinetic';
        
        document.getElementById('sim-asteroid').textContent = asteroidName;
        document.getElementById('sim-method').textContent = this.getDefenseMethodName(defenseMethod);
        
        // Determine outcome based on method and asteroid
        const outcome = this.calculateOutcome(asteroidName, defenseMethod);
        
        document.getElementById('sim-outcome').innerHTML = outcome.text;
        
        // Update animation
        const animation = document.getElementById('outcome-animation');
        animation.className = outcome.success ? 'success-animation' : 'failure-animation';
        
        if (!document.getElementById('outcome-styles')) {
            const style = document.createElement('style');
            style.id = 'outcome-styles';
            style.textContent = `
                .success-animation {
                    background: radial-gradient(circle, rgba(0, 255, 136, 0.6) 0%, transparent 70%);
                    animation: successPulse 2s ease-in-out infinite;
                }
                .failure-animation {
                    background: radial-gradient(circle, rgba(255, 107, 107, 0.6) 0%, transparent 70%);
                    animation: failurePulse 2s ease-in-out infinite;
                }
                @keyframes failurePulse {
                    0%, 100% { transform: scale(0.8); opacity: 0.5; }
                    50% { transform: scale(1.2); opacity: 1; }
                }
            `;
            document.head.appendChild(style);
        }
    }

    getDefenseMethodName(method) {
        const names = {
            nuclear: 'Nuclear Missile',
            kinetic: 'Kinetic Impact',
            laser: 'Space Laser'
        };
        return names[method] || method;
    }

    calculateOutcome(asteroid, method) {
        // Simulate realistic outcomes based on method and asteroid type
        if (method === 'laser') {
            return {
                success: false,
                text: '🚧 Technology not yet available'
            };
        }
        
        if (method === 'nuclear' && asteroid.includes('small')) {
            return {
                success: true,
                text: 'Mission Successful ✅'
            };
        }
        
        if (method === 'kinetic') {
            return {
                success: true,
                text: 'Orbit Successfully Altered ✅'
            };
        }
        
        return {
            success: false,
            text: 'Partial Success ⚠️'
        };
    }

    resetQuiz() {
        // Reset quiz state
        document.querySelectorAll('.quiz-option').forEach(option => {
            option.classList.remove('correct', 'incorrect');
            option.disabled = false;
        });
        
        document.getElementById('quiz-result').classList.remove('show', 'correct', 'incorrect');
    }

    handleQuizAnswer(answer) {
        const correctAnswer = 'dart';
        const resultEl = document.getElementById('quiz-result');
        const currentTranslations = translations[this.currentLanguage];
        
        // Disable all options
        document.querySelectorAll('.quiz-option').forEach(option => {
            option.disabled = true;
            
            if (option.dataset.answer === correctAnswer) {
                option.classList.add('correct');
            } else if (option.dataset.answer === answer && answer !== correctAnswer) {
                option.classList.add('incorrect');
            }
        });
        
        // Show result
        if (answer === correctAnswer) {
            resultEl.innerHTML = currentTranslations.quiz.correctAnswer;
            resultEl.classList.add('show', 'correct');
        } else {
            resultEl.innerHTML = currentTranslations.quiz.incorrectAnswer;
            resultEl.classList.add('show', 'incorrect');
        }
        
        // Proceed to finale after delay
        setTimeout(() => {
            this.transitionToSection('finale');
        }, 3000);
    }

    showFinale() {
        // Animate finale text
        const fadeElements = document.querySelectorAll('#finale .fade-in-text');
        fadeElements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                element.style.transition = 'all 1s ease';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 1000);
        });
        
        // Show achievement badge after delay
        setTimeout(() => {
            this.showAchievementBadge();
        }, 2000);
    }

    showAchievementBadge() {
        const badge = document.getElementById('achievement-badge');
        const asteroidSpan = document.getElementById('saved-asteroid');
        const dateEl = badge.querySelector('.badge-date');
        
        asteroidSpan.textContent = this.selectedAsteroid || 'Apophis';
        dateEl.textContent = new Date().toLocaleDateString();
        
        badge.classList.add('show');
    }

    shareAchievement() {
        const asteroidName = this.selectedAsteroid || 'Apophis';
        const defenseMethod = this.getDefenseMethodName(this.selectedDefense);
        const currentTranslations = translations[this.currentLanguage];
        
        let shareText;
        if (this.currentLanguage === 'ar') {
            shareText = `🛡️ لقد أصبحت مدافعاً عن الأرض! نجحت في حماية كوكبنا من الكويكب ${asteroidName} باستخدام ${defenseMethod}. انضم إلى مهمة أسترا لتعلم الدفاع الكوكبي! #مدافع_الأرض #أسترا`;
        } else {
            shareText = `🛡️ I just became an Earth Defender! I successfully protected our planet from asteroid ${asteroidName} using ${defenseMethod}. Join the ASTRA mission to learn about planetary defense! #EarthDefender #ASTRA`;
        }
        
        if (navigator.share) {
            navigator.share({
                title: this.currentLanguage === 'ar' ? 'أسترا - إنجاز مدافع الأرض' : 'ASTRA - Earth Defender Achievement',
                text: shareText,
                url: window.location.href
            });
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(shareText).then(() => {
                const message = this.currentLanguage === 'ar' 
                    ? 'تم نسخ الإنجاز! شاركه على وسائل التواصل الاجتماعي.'
                    : 'Achievement copied to clipboard! Share it on social media.';
                alert(message);
            });
        }
    }

    learnMore() {
        // In a real implementation, this would link to expert mode or NASA resources
        window.open('https://www.nasa.gov/planetarydefense', '_blank');
    }

    createParticleEffects() {
        // Create floating particles for enhanced visual appeal
        const createParticle = (container) => {
            const particle = document.createElement('div');
            particle.className = 'floating-particle';
            particle.style.cssText = `
                position: absolute;
                width: 2px;
                height: 2px;
                background: rgba(0, 255, 136, 0.6);
                border-radius: 50%;
                pointer-events: none;
                animation: float 10s linear infinite;
            `;
            
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 10 + 's';
            
            container.appendChild(particle);
            
            // Remove particle after animation
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 10000);
        };
        
        // Add floating animation keyframes
        if (!document.getElementById('particle-styles')) {
            const style = document.createElement('style');
            style.id = 'particle-styles';
            style.textContent = `
                @keyframes float {
                    0% {
                        transform: translateY(100vh) translateX(0);
                        opacity: 0;
                    }
                    10% {
                        opacity: 1;
                    }
                    90% {
                        opacity: 1;
                    }
                    100% {
                        transform: translateY(-100px) translateX(${Math.random() * 100 - 50}px);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        // Create particles periodically
        setInterval(() => {
            const activeSection = document.querySelector('.section.active');
            if (activeSection && Math.random() > 0.7) {
                createParticle(activeSection);
            }
        }, 2000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    try {
        window.astraApp = new AstraApp();
    } catch (error) {
        console.error('Failed to initialize ASTRA app:', error);
    }
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (window.astraApp && window.astraApp.orbitalAnimation) {
        if (document.hidden) {
            window.astraApp.orbitalAnimation.running = false;
        } else if (window.astraApp.currentSection === 'neo-data') {
            window.astraApp.startOrbitalAnimations();
        }
    }
});

// Prevent context menu on right click for immersive experience
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});

// Add smooth scrolling behavior
document.documentElement.style.scrollBehavior = 'smooth';
