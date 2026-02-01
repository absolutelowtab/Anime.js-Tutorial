// Основной JavaScript файл для учебника по Anime.js

document.addEventListener('DOMContentLoaded', function() {
    console.log('Учебник по Anime.js загружен!');

    // ===== ПЕРЕКЛЮЧЕНИЕ ТЕМЫ =====
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('i');
    
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    updateThemeIcon(savedTheme);
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        themeToggle.style.transform = 'scale(0.9)';
        setTimeout(() => {
            themeToggle.style.transform = 'scale(1)';
        }, 150);
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
    
    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.className = 'fas fa-sun';
            themeIcon.style.color = '#FFD700';
        } else {
            themeIcon.className = 'fas fa-moon';
            themeIcon.style.color = '';
        }
    }

    // ===== АКТИВНЫЙ ПУНКТ НАВИГАЦИИ =====
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    
    function updateActiveLink() {
        let currentSection = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveLink);
    
    // ===== ГЛАВНАЯ ДЕМОНСТРАЦИЯ =====
    // Анимация кубиков в заголовке
    const heroAnimation = anime({
        targets: '.demo-box',
        translateY: [
            { value: -40, duration: 800, easing: 'easeOutSine' },
            { value: 0, duration: 600, easing: 'easeInOutSine' }
        ],
        rotate: {
            value: ['0deg', '360deg'],
            duration: 2000,
            easing: 'easeInOutSine'
        },
        scale: [
            { value: 1.2, duration: 800, easing: 'easeOutSine' },
            { value: 1, duration: 600, easing: 'easeInOutSine' }
        ],
        delay: anime.stagger(200, { start: 500 }),
        loop: true,
        direction: 'alternate'
    });

    // ===== БАЗОВАЯ ДЕМОНСТРАЦИЯ =====
    const basicStart = document.getElementById('basicStart');
    const basicReset = document.getElementById('basicReset');
    const basicDuration = document.getElementById('basicDuration');
    const basicDurationValue = document.getElementById('basicDurationValue');
    const basicObject = document.getElementById('basicObject');
    
    let basicAnimation;
    
    if (basicDuration && basicDurationValue) {
        basicDurationValue.textContent = `${basicDuration.value}ms`;
        basicDuration.addEventListener('input', function() {
            basicDurationValue.textContent = `${basicDuration.value}ms`;
        });
    }
    
    function createBasicAnimation() {
        if (basicAnimation) basicAnimation.pause();
        
        basicAnimation = anime({
            targets: '#basicObject',
            translateX: 250,
            rotate: '1turn',
            scale: 1.5,
            backgroundColor: '#059669',
            duration: parseInt(basicDuration.value) || 1500,
            easing: 'easeInOutSine',
            direction: 'alternate',
            autoplay: true,
            complete: function() {
                showNotification('Базовая анимация завершена!', 'success');
            }
        });
    }
    
    if (basicStart) {
        basicStart.addEventListener('click', function() {
            if (!basicAnimation || basicAnimation.completed) {
                createBasicAnimation();
                this.textContent = 'Запустить заново';
                this.style.background = 'linear-gradient(135deg, #059669, #10b981)';
            } else if (basicAnimation.paused) {
                basicAnimation.play();
                this.textContent = 'Запустить заново';
                this.style.background = 'linear-gradient(135deg, #059669, #10b981)';
            } else {
                basicAnimation.restart();
            }
        });
    }
    
    if (basicReset) {
        basicReset.addEventListener('click', function() {
            if (basicAnimation) {
                basicAnimation.pause();
                basicAnimation.seek(0);
            }
            
            anime({
                targets: '#basicObject',
                translateX: 0,
                rotate: '0turn',
                scale: 1,
                backgroundColor: '#2563eb',
                duration: 300,
                easing: 'easeOutSine'
            });
            
            if (basicStart) {
                basicStart.textContent = 'Запустить анимацию';
                basicStart.style.background = 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))';
            }
        });
    }
    
    // Создаем начальную анимацию
    createBasicAnimation();

    // ===== ДЕМОНСТРАЦИЯ EASING FUNCTIONS =====
    const easingDemoBtn = document.getElementById('easingDemoBtn');
    
    if (easingDemoBtn) {
        easingDemoBtn.addEventListener('click', function() {
            const easingTypes = [
                'linear',
                'easeInOutSine', 
                'easeOutElastic',
                'easeOutBounce'
            ];
            
            const demoContainer = document.querySelector('.timing-functions-demo');
            if (!demoContainer) return;
            
            // Останавливаем все предыдущие анимации
            anime.remove('.timing-ball');
            
            // Анимируем все шарики с разными easing функциями
            const balls = demoContainer.querySelectorAll('.timing-ball');
            
            balls.forEach((ball, index) => {
                if (index < easingTypes.length) {
                    // Сбрасываем позицию
                    ball.style.transform = 'translateX(0)';
                    
                    anime({
                        targets: ball,
                        translateX: 'calc(100% - 40px)',
                        duration: 2000,
                        easing: easingTypes[index],
                        direction: 'alternate',
                        loop: true,
                        autoplay: true
                    });
                }
            });
            
            this.textContent = 'Демо запущено!';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = 'Запустить демо easing функций';
                this.disabled = false;
            }, 5000);
            
            showNotification('Демонстрация easing функций запущена!', 'success');
        });
        
        // Запускаем только linear по умолчанию
        const linearBall = document.querySelector('[data-timing="linear"] .timing-ball');
        if (linearBall) {
            linearBall.style.transform = 'translateX(0)';
            anime({
                targets: linearBall,
                translateX: 'calc(100% - 40px)',
                duration: 2000,
                easing: 'linear',
                direction: 'alternate',
                loop: true,
                autoplay: true
            });
        }
    }

    // ===== ДЕМОНСТРАЦИЯ STAGGER =====
    const staggerStart = document.getElementById('staggerStart');
    const staggerDelay = document.getElementById('staggerDelay');
    const staggerDelayValue = document.getElementById('staggerDelayValue');
    const staggerDemo = document.getElementById('staggerDemo');
    
    let staggerAnimation;
    
    if (staggerDelay && staggerDelayValue) {
        staggerDelayValue.textContent = `${staggerDelay.value}ms`;
        staggerDelay.addEventListener('input', function() {
            staggerDelayValue.textContent = `${staggerDelay.value}ms`;
        });
    }
    
    if (staggerStart && staggerDemo) {
        staggerStart.addEventListener('click', function() {
            if (staggerAnimation) {
                staggerAnimation.restart();
                return;
            }
            
            staggerAnimation = anime({
                targets: staggerDemo.querySelectorAll('.stagger-item'),
                translateX: 250,
                scale: [0.5, 1],
                opacity: [0, 1],
                delay: anime.stagger(parseInt(staggerDelay.value) || 100),
                duration: 1500,
                easing: 'easeOutElastic',
                direction: 'alternate',
                loop: false,
                autoplay: true,
                complete: function() {
                    showNotification('Stagger анимация завершена!', 'success');
                }
            });
        });
    }
    
    // ===== УПРАВЛЕНИЕ АНИМАЦИЯМИ =====
    const controlsPlay = document.getElementById('controlsPlay');
    const controlsPause = document.getElementById('controlsPause');
    const controlsRestart = document.getElementById('controlsRestart');
    const controlsReverse = document.getElementById('controlsReverse');
    const controlsReset = document.getElementById('controlsReset');
    const controlsSeek = document.getElementById('controlsSeek');
    const controlsSeekValue = document.getElementById('controlsSeekValue');
    const controlsObject = document.getElementById('controlsObject');
    
    let controlsAnimation;
    
    // Создаем анимацию для управления
    controlsAnimation = anime({
        targets: '#controlsObject',
        translateX: 250,
        rotate: '1turn',
        scale: 1.5,
        backgroundColor: ['#2563eb', '#059669', '#db2777'],
        duration: 2000,
        easing: 'easeInOutSine',
        direction: 'alternate',
        autoplay: false,
        update: function(anim) {
            if (controlsSeek && controlsSeekValue) {
                controlsSeek.value = anim.currentTime;
                controlsSeekValue.textContent = `${Math.round(anim.currentTime)}ms`;
            }
        }
    });
    
    // Настройка слайдера
    if (controlsSeek && controlsSeekValue) {
        controlsSeek.max = controlsAnimation.duration;
        controlsSeekValue.textContent = '0ms';
        
        controlsSeek.addEventListener('input', function() {
            const time = parseInt(controlsSeek.value);
            controlsSeekValue.textContent = `${time}ms`;
            controlsAnimation.seek(time);
        });
    }
    
    // Кнопки управления
    if (controlsPlay) {
        controlsPlay.addEventListener('click', function() {
            controlsAnimation.play();
            showNotification('Анимация запущена', 'success');
        });
    }
    
    if (controlsPause) {
        controlsPause.addEventListener('click', function() {
            controlsAnimation.pause();
            showNotification('Анимация на паузе', 'success');
        });
    }
    
    if (controlsRestart) {
        controlsRestart.addEventListener('click', function() {
            controlsAnimation.restart();
            controlsAnimation.play();
            showNotification('Анимация перезапущена', 'success');
        });
    }
    
    if (controlsReverse) {
        controlsReverse.addEventListener('click', function() {
            controlsAnimation.reverse();
            controlsAnimation.play();
            showNotification('Направление изменено', 'success');
        });
    }
    
    if (controlsReset) {
        controlsReset.addEventListener('click', function() {
            controlsAnimation.pause();
            controlsAnimation.seek(0);
            if (controlsSeek) {
                controlsSeek.value = 0;
                controlsSeekValue.textContent = '0ms';
            }
            showNotification('Анимация сброшена', 'success');
        });
    }

    // ===== TIMELINE ДЕМОНСТРАЦИЯ =====
    const timelineStart = document.getElementById('timelineStart');
    const timelinePause = document.getElementById('timelinePause');
    
    let timelineAnimation;
    
    if (timelineStart) {
        timelineStart.addEventListener('click', function() {
            if (timelineAnimation) {
                timelineAnimation.restart();
                timelineAnimation.play();
                return;
            }
            
            // Сбрасываем позиции
            anime({
                targets: '.timeline-item',
                translateX: 0,
                backgroundColor: '#4b5563',
                scale: 1,
                duration: 0
            });
            
            // Создаем timeline
            timelineAnimation = anime.timeline({
                easing: 'easeOutExpo',
                duration: 750,
                autoplay: true
            });
            
            // Добавляем анимации в последовательность
            timelineAnimation
            .add({
                targets: '#timeline1',
                translateX: 250,
                backgroundColor: '#2563eb',
                scale: 1.5
            })
            .add({
                targets: '#timeline2',
                translateX: 250,
                backgroundColor: '#059669',
                scale: 1.5
            }, '-=300')
            .add({
                targets: '#timeline3',
                translateX: 250,
                backgroundColor: '#db2777',
                scale: 1.5
            }, '-=300')
            .add({
                targets: ['.timeline-item'],
                translateX: 0,
                backgroundColor: '#4b5563',
                scale: 1,
                duration: 500,
                delay: anime.stagger(100),
                complete: function() {
                    showNotification('Timeline анимация завершена', 'success');
                }
            });
            
            showNotification('Timeline анимация запущена', 'success');
        });
    }
    
    if (timelinePause) {
        timelinePause.addEventListener('click', function() {
            if (timelineAnimation) {
                if (timelineAnimation.paused) {
                    timelineAnimation.play();
                    this.textContent = 'Пауза';
                    showNotification('Timeline продолжена', 'success');
                } else {
                    timelineAnimation.pause();
                    this.textContent = 'Продолжить';
                    showNotification('Timeline на паузе', 'success');
                }
            }
        });
    }

    // ===== ПРИМЕРЫ АНИМАЦИЙ =====
    const exampleButtons = document.querySelectorAll('.example-btn');
    const exampleCodeButtons = document.querySelectorAll('.example-code-btn');
    
    // Коды анимаций для модального окна
    const animationCodes = {
        pulse: `// Анимация пульсации
anime({
  targets: '.pulse-circle',
  scale: [1, 1.2, 1],
  backgroundColor: [
    '#2563eb',
    '#059669',
    '#db2777',
    '#2563eb'
  ],
  duration: 1500,
  easing: 'easeInOutSine',
  loop: true,
  direction: 'alternate'
});`,
        
        morph: `// Анимация морфинга
anime({
  targets: '.morph-box',
  borderRadius: ['10px', '50%', '10px'],
  rotate: '1turn',
  scale: [1, 1.5, 1],
  backgroundColor: [
    '#2563eb',
    '#059669',
    '#db2777',
    '#2563eb'
  ],
  duration: 2000,
  easing: 'easeInOutSine',
  loop: true,
  direction: 'alternate'
});`,
        
        text: `// Текстовая анимация
anime({
  targets: '.text-animation',
  translateX: 100,
  rotate: '0.5turn',
  scale: 1.5,
  color: '#db2777',
  duration: 1500,
  easing: 'easeOutElastic',
  direction: 'alternate',
  loop: true
});`,
        
        path: `// Движение по SVG пути
const path = anime.path('#motionPath');

anime({
  targets: '#pathDot',
  translateX: path('x'),
  translateY: path('y'),
  rotate: path('angle'),
  duration: 2000,
  easing: 'easeInOutSine',
  loop: false
});`,
        
        wave: `// Волновая анимация (stagger)
anime({
  targets: '.wave-dot',
  translateY: [
    { value: -30, duration: 500 },
    { value: 0, duration: 500 }
  ],
  scale: [1, 1.5, 1],
  opacity: [0.5, 1, 0.5],
  delay: anime.stagger(100),
  duration: 1500,
  easing: 'easeInOutSine',
  loop: true,
  direction: 'alternate'
});`,
        
        particles: `// Анимация частиц
anime({
  targets: '.particle',
  translateX: function() {
    return anime.random(-100, 100);
  },
  translateY: function() {
    return anime.random(-100, 100);
  },
  scale: [0, 1],
  opacity: [0, 1],
  duration: 1500,
  easing: 'easeOutExpo',
  delay: anime.stagger(100),
  complete: function() {
    // Обратный эффект
    anime({
      targets: '.particle',
      translateX: 0,
      translateY: 0,
      scale: 0,
      opacity: 0,
      duration: 1000,
      easing: 'easeInExpo',
      delay: anime.stagger(100)
    });
  }
});`,
        
        interactive: `// Интерактивная анимация
const interactiveBox = document.querySelector('.interactive-box');

interactiveBox.addEventListener('mouseenter', function() {
  anime({
    targets: this,
    scale: 1.2,
    rotate: '5deg',
    backgroundColor: '#059669',
    duration: 300,
    easing: 'easeOutSine'
  });
});

interactiveBox.addEventListener('mouseleave', function() {
  anime({
    targets: this,
    scale: 1,
    rotate: '0deg',
    backgroundColor: '#2563eb',
    duration: 300,
    easing: 'easeOutSine'
  });
});`,
        
        loading: `// Анимация загрузки
anime({
  targets: '.loading-circle',
  translateY: [
    { value: -20, duration: 500, easing: 'easeOutSine' },
    { value: 0, duration: 500, easing: 'easeInSine' }
  ],
  backgroundColor: [
    '#2563eb',
    '#059669',
    '#db2777',
    '#2563eb'
  ],
  delay: anime.stagger(100),
  loop: true,
  direction: 'alternate'
});`,
        
        transform3d: `// 3D трансформации
anime({
  targets: '.transform-3d',
  rotateX: '180deg',
  rotateY: '180deg',
  rotateZ: '90deg',
  scale: 1.5,
  duration: 2000,
  easing: 'easeInOutSine',
  direction: 'alternate',
  loop: true
});`
    };
    
    // Обработчики для кнопок примеров
    exampleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const target = this.getAttribute('data-target');
            
            // Для каждого типа анимации
            switch(target) {
                case 'pulse':
                    anime({
                        targets: '#pulseExample .pulse-circle',
                        scale: [1, 1.2, 1],
                        backgroundColor: [
                            '#2563eb',
                            '#059669',
                            '#db2777',
                            '#2563eb'
                        ],
                        duration: 1500,
                        easing: 'easeInOutSine',
                        loop: false
                    });
                    break;
                    
                case 'morph':
                    anime({
                        targets: '#morphExample .morph-box',
                        borderRadius: ['10px', '50%', '10px'],
                        rotate: '1turn',
                        scale: [1, 1.5, 1],
                        backgroundColor: [
                            '#2563eb',
                            '#059669',
                            '#db2777',
                            '#2563eb'
                        ],
                        duration: 2000,
                        easing: 'easeInOutSine',
                        loop: false
                    });
                    break;
                    
                case 'text':
                    anime({
                        targets: '#textExample .text-animation',
                        translateX: 50,
                        rotate: '0.5turn',
                        scale: 1.5,
                        color: '#db2777',
                        duration: 1500,
                        easing: 'easeOutElastic',
                        direction: 'alternate',
                        loop: false
                    });
                    break;
                    
                case 'path':
                    const pathElement = document.querySelector('#motionPath');
                    const dotElement = document.querySelector('#pathDot');
                    
                    if (pathElement && dotElement) {
                        // Сбрасываем позицию точки
                        anime.set(dotElement, {
                            translateX: 0,
                            translateY: 0,
                            rotate: 0
                        });
                        
                        // Получаем путь анимации
                        const motionPath = anime.path(pathElement);
                        
                        // Запускаем анимацию движения по пути
                        anime({
                            targets: dotElement,
                            translateX: motionPath('x'),
                            translateY: motionPath('y'),
                            rotate: motionPath('angle'),
                            duration: 2000,
                            easing: 'easeInOutSine',
                            loop: false,
                            autoplay: true,
                            complete: function() {
                                // Возвращаем в начальное положение
                                setTimeout(() => {
                                    anime({
                                        targets: dotElement,
                                        translateX: 0,
                                        translateY: 0,
                                        rotate: 0,
                                        duration: 500,
                                        easing: 'easeOutSine'
                                    });
                                }, 300);
                            }
                        });
                    }
                    break;
                    
                case 'wave':
                    anime({
                        targets: '#waveExample .wave-dot',
                        translateY: [
                            { value: -30, duration: 500 },
                            { value: 0, duration: 500 }
                        ],
                        scale: [1, 1.5, 1],
                        opacity: [0.5, 1, 0.5],
                        delay: anime.stagger(100),
                        duration: 1500,
                        easing: 'easeInOutSine',
                        loop: false
                    });
                    break;
                    
                case 'particles':
                    anime({
                        targets: '#particlesExample .particle',
                        translateX: function() {
                            return anime.random(-50, 50);
                        },
                        translateY: function() {
                            return anime.random(-50, 50);
                        },
                        scale: [0, 1],
                        opacity: [0, 1],
                        duration: 1000,
                        easing: 'easeOutExpo',
                        delay: anime.stagger(100),
                        complete: function() {
                            anime({
                                targets: '#particlesExample .particle',
                                translateX: 0,
                                translateY: 0,
                                scale: 0,
                                opacity: 0,
                                duration: 800,
                                easing: 'easeInExpo',
                                delay: anime.stagger(50)
                            });
                        }
                    });
                    break;
                    
                case 'interactive':
                    // Демо-версия интерактивной анимации
                    const interactiveBox = document.querySelector('#interactiveBox');
                    
                    if (interactiveBox) {
                        anime({
                            targets: interactiveBox,
                            scale: 1.2,
                            rotate: '5deg',
                            backgroundColor: '#059669',
                            duration: 300,
                            easing: 'easeOutSine',
                            complete: function() {
                                setTimeout(() => {
                                    anime({
                                        targets: interactiveBox,
                                        scale: 1,
                                        rotate: '0deg',
                                        backgroundColor: '#2563eb',
                                        duration: 300,
                                        easing: 'easeOutSine'
                                    });
                                }, 1000);
                            }
                        });
                    }
                    break;
                    
                case 'loading':
                    anime({
                        targets: '#loadingAnimation .loading-circle',
                        translateY: [
                            { value: -20, duration: 500, easing: 'easeOutSine' },
                            { value: 0, duration: 500, easing: 'easeInSine' }
                        ],
                        backgroundColor: [
                            '#2563eb',
                            '#059669',
                            '#db2777'
                        ],
                        delay: anime.stagger(100, {from: 'center'}),
                        loop: false,
                        direction: 'alternate'
                    });
                    break;
            }
            
            if (target) {
                showNotification(`Анимация "${target}" запущена`, 'success');
            }
        });
    });
    
    // ===== ИНИЦИАЛИЗАЦИЯ ИНТЕРАКТИВНОЙ АНИМАЦИИ =====
    const interactiveBox = document.getElementById('interactiveBox');
    
    if (interactiveBox) {
        interactiveBox.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.2,
                rotate: '5deg',
                backgroundColor: '#059669',
                duration: 300,
                easing: 'easeOutSine'
            });
        });
        
        interactiveBox.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                rotate: '0deg',
                backgroundColor: '#2563eb',
                duration: 300,
                easing: 'easeOutSine'
            });
        });
    }
    
    // Кнопка 3D трансформации
    const transform3DBtn = document.getElementById('transform3DBtn');
    if (transform3DBtn) {
        transform3DBtn.addEventListener('click', function() {
            anime({
                targets: '#transform3D',
                rotateX: '180deg',
                rotateY: '180deg',
                rotateZ: '90deg',
                scale: 1.5,
                duration: 2000,
                easing: 'easeInOutSine',
                direction: 'alternate',
                loop: false
            });
            
            showNotification('3D трансформация запущена', 'success');
        });
    }
    
    // Кнопки для показа кода
    exampleCodeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const codeType = this.getAttribute('data-code');
            const card = this.closest('.example-card, .advanced-example');
            const title = card.querySelector('h3, h4').textContent;
            
            if (animationCodes[codeType]) {
                showCodeModal(title, animationCodes[codeType]);
            }
        });
    });
    
    // ===== ПРАКТИЧЕСКОЕ ЗАДАНИЕ =====
    const practiceStart = document.getElementById('practiceStart');
    const practicePause = document.getElementById('practicePause');
    const practiceRestart = document.getElementById('practiceRestart');
    const practiceReset = document.getElementById('practiceReset');
    const runPractice = document.getElementById('runPractice');
    const practiceCode = document.getElementById('practiceCode');
    const practiceElement = document.getElementById('practiceElement');
    
    let practiceAnimation = null;
    
    // Запуск пользовательского кода
    if (runPractice && practiceCode) {
        runPractice.addEventListener('click', function() {
            const code = practiceCode.value;
            
            try {
                // Выполняем код пользователя
                const result = eval(code);
                
                // Проверяем результат
                if (result && typeof result.play === 'function') {
                    practiceAnimation = result;
                    showNotification('Анимация создана! Используйте кнопки управления.', 'success');
                } else {
                    showNotification('Код должен возвращать объект анимации anime()', 'error');
                }
            } catch (error) {
                showNotification('Ошибка в коде: ' + error.message, 'error');
                console.error('JavaScript Error:', error);
            }
        });
    }
    
    // Кнопки управления практической анимацией
    if (practiceStart) {
        practiceStart.addEventListener('click', function() {
            if (practiceAnimation) {
                if (practiceAnimation.paused) {
                    practiceAnimation.play();
                    showNotification('Анимация продолжена', 'success');
                } else if (practiceAnimation.completed) {
                    practiceAnimation.restart();
                    practiceAnimation.play();
                    showNotification('Анимация перезапущена', 'success');
                } else {
                    practiceAnimation.play();
                    showNotification('Анимация запущена', 'success');
                }
            } else {
                showNotification('Сначала создайте анимацию, нажав "Запустить код"', 'error');
            }
        });
    }
    
    if (practicePause) {
        practicePause.addEventListener('click', function() {
            if (practiceAnimation) {
                if (practiceAnimation.paused) {
                    practiceAnimation.play();
                    this.textContent = '⏸ Пауза';
                    showNotification('Анимация продолжена', 'success');
                } else {
                    practiceAnimation.pause();
                    this.textContent = '▶ Продолжить';
                    showNotification('Анимация на паузе', 'success');
                }
            }
        });
    }
    
    if (practiceRestart) {
        practiceRestart.addEventListener('click', function() {
            if (practiceAnimation) {
                practiceAnimation.restart();
                practiceAnimation.play();
                showNotification('Анимация перезапущена', 'success');
            }
        });
    }
    
    if (practiceReset) {
        practiceReset.addEventListener('click', function() {
            if (practiceAnimation) {
                practiceAnimation.pause();
                practiceAnimation.seek(0);
                
                // Быстрый сброс стилей
                anime({
                    targets: practiceElement,
                    translateX: 0,
                    translateY: 0,
                    rotate: '0deg',
                    scale: 1,
                    backgroundColor: '#2563eb',
                    borderRadius: '10px',
                    duration: 300,
                    easing: 'easeOutSine'
                });
                
                showNotification('Анимация сброшена', 'success');
            }
        });
    }
    
    // Создаем базовую анимацию для практики по умолчанию
    practiceAnimation = anime({
        targets: '#practiceElement',
        translateX: 200,
        translateY: -100,
        rotate: '1turn',
        scale: [1, 1.5, 1],
        backgroundColor: [
            '#2563eb',
            '#059669',
            '#db2777',
            '#2563eb'
        ],
        borderRadius: ['10px', '50%', '10px'],
        duration: 3000,
        easing: 'easeInOutSine',
        direction: 'alternate',
        autoplay: false
    });
    
    // ===== ПОДПИСКА НА РАССЫЛКУ =====
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            setTimeout(() => {
                showNotification(`Спасибо за подписку! На ${email} отправлено подтверждение.`, 'success');
                this.reset();
            }, 500);
        });
    }
    
    // ===== МОДАЛЬНОЕ ОКНО =====
    const modal = document.getElementById('codeModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalCode = document.getElementById('modalCode');
    const modalClose = document.getElementById('modalClose');
    const copyCodeBtn = document.getElementById('copyCode');
    const tryCodeBtn = document.getElementById('tryCode');
    
    function showCodeModal(title, code) {
        if (!modal || !modalTitle || !modalCode) return;
        
        modalTitle.textContent = `Код анимации: ${title}`;
        modalCode.innerHTML = '';
        const codeText = document.createTextNode(code);
        modalCode.appendChild(codeText);
        
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        highlightSyntax(modalCode);
    }
    
    if (modalClose) {
        modalClose.addEventListener('click', function() {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
        });
    }
    
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.classList.remove('show');
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    if (copyCodeBtn) {
        copyCodeBtn.addEventListener('click', function() {
            if (!modalCode) return;
            
            const codeToCopy = modalCode.textContent;
            navigator.clipboard.writeText(codeToCopy).then(() => {
                showNotification('Код скопирован в буфер обмена!', 'success');
            }).catch(err => {
                console.error('Ошибка копирования: ', err);
                showNotification('Не удалось скопировать код', 'error');
            });
        });
    }
    
    if (tryCodeBtn && practiceCode) {
        tryCodeBtn.addEventListener('click', function() {
            if (!modalCode) return;
            
            const code = modalCode.textContent;
            practiceCode.value = code;
            
            document.querySelector('.practice-section').scrollIntoView({
                behavior: 'smooth'
            });
            
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
            
            showNotification('Код добавлен в редактор!', 'success');
        });
    }
    
    // ===== УВЕДОМЛЕНИЯ =====
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notificationText');
    
    function showNotification(message, type = 'success') {
        if (!notification || !notificationText) return;
        
        notificationText.textContent = message;
        
        if (type === 'error') {
            notification.style.background = 'linear-gradient(135deg, #ef4444, #f97316)';
        } else if (type === 'warning') {
            notification.style.background = 'linear-gradient(135deg, #f59e0b, #fbbf24)';
        } else {
            notification.style.background = 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))';
        }
        
        notification.classList.add('show');
        
        if (window.notificationTimer) {
            clearTimeout(window.notificationTimer);
        }
        
        window.notificationTimer = setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }
    
    if (notification) {
        notification.addEventListener('click', function() {
            this.classList.remove('show');
            if (window.notificationTimer) {
                clearTimeout(window.notificationTimer);
            }
        });
    }
    
    // ===== ПОДСВЕТКА СИНТАКСИСА =====
    function highlightSyntax(element) {
        if (!element) return;
        
        let code = element.textContent;
        
        const keywords = [
            'anime', 'targets', 'duration', 'easing', 'delay',
            'loop', 'direction', 'autoplay', 'complete', 'update',
            'translateX', 'translateY', 'rotate', 'scale', 'opacity',
            'backgroundColor', 'borderRadius', 'stagger', 'timeline',
            'play', 'pause', 'restart', 'reverse', 'seek', 'reset'
        ];
        
        keywords.forEach(keyword => {
            const regex = new RegExp(`\\b(${keyword})\\b`, 'g');
            code = code.replace(regex, `<span class="keyword">$1</span>`);
        });
        
        code = code.replace(/(\d+)(ms|deg|px|%)/g, '<span class="value">$1$2</span>');
        code = code.replace(/#([0-9a-f]{3,6})\b/gi, '<span class="color">#$1</span>');
        code = code.replace(/'(.*?)'/g, '<span class="string">\'$1\'</span>');
        code = code.replace(/\/\/.*$/gm, '<span class="comment">$&</span>');
        
        element.innerHTML = code;
    }
    
    const syntaxStyles = `
        .keyword { color: #2563eb; font-weight: bold; }
        .value { color: #059669; }
        .color { color: #db2777; }
        .string { color: #d97706; }
        .comment { color: #6b7280; font-style: italic; }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = syntaxStyles;
    document.head.appendChild(styleSheet);
    
    // ===== ПЛАВНАЯ ПРОКРУТКА =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#' || href === '#!') return;
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                e.preventDefault();
                
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===== ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ =====
    updateActiveLink();
    
    setTimeout(() => {
        showNotification('Добро пожаловать в учебник по Anime.js! Начните изучение с раздела "Основы".', 'success');
    }, 1000);
    
    // ===== ОБРАБОТЧИКИ СОБЫТИЙ КЛАВИАТУРЫ =====
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal && modal.classList.contains('show')) {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
        
        if (e.ctrlKey && e.key === 't') {
            e.preventDefault();
            themeToggle.click();
        }
    });
});