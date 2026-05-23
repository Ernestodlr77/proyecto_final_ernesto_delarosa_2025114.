document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    initNavbar();
    initMobileMenu();
    initScrollReveal();
    initCounters();
    initFilters();
    initContactForm();
    initCharCounter();
    initCardGlow();
});

function initTheme() {
    var saved = localStorage.getItem('rm-theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);

    var btn = document.getElementById('themeBtn');
    if (!btn) return;

    btn.addEventListener('click', function() {
        var current = document.documentElement.getAttribute('data-theme');
        var next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('rm-theme', next);

        var msg = next === 'dark' ? 'Modo oscuro activado' : 'Modo claro activado';
        toast(msg, 'info');
    });
}

function initNavbar() {
    var nav = document.getElementById('navbar');
    if (!nav) return;

    window.addEventListener('scroll', function() {
        if (window.scrollY > 60) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
}

function initMobileMenu() {
    var toggle = document.getElementById('menuToggle');
    var menu = document.getElementById('navMenu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', function() {
        toggle.classList.toggle('active');
        menu.classList.toggle('open');
    });

    menu.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function() {
            toggle.classList.remove('active');
            menu.classList.remove('open');
        });
    });

    document.addEventListener('click', function(e) {
        if (!menu.contains(e.target) && !toggle.contains(e.target)) {
            toggle.classList.remove('active');
            menu.classList.remove('open');
        }
    });
}

function initScrollReveal() {
    var items = document.querySelectorAll('.dest-card, .pkg-card, .test-card, .detail-card, .info-item');

    items.forEach(function(el, i) {
        el.classList.add('reveal');
        el.style.transitionDelay = (i % 4) * 0.1 + 's';
    });

    function check() {
        items.forEach(function(el) {
            var top = el.getBoundingClientRect().top;
            if (top < window.innerHeight - 100) {
                el.classList.add('visible');
            }
        });
    }

    window.addEventListener('scroll', check);
    check();
}

function initCounters() {
    var nums = document.querySelectorAll('.stat-num');
    if (!nums.length) return;

    var started = false;

    function animate() {
        nums.forEach(function(el) {
            var target = parseInt(el.getAttribute('data-target'));
            var duration = 2000;
            var start = performance.now();

            function tick(now) {
                var elapsed = now - start;
                var progress = Math.min(elapsed / duration, 1);
                var eased = 1 - Math.pow(1 - progress, 3);
                var current = Math.floor(eased * target);
                el.textContent = current.toLocaleString() + '+';

                if (progress < 1) requestAnimationFrame(tick);
            }

            requestAnimationFrame(tick);
        });
    }

    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting && !started) {
                started = true;
                animate();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    var statsEl = document.querySelector('.stats-bar');
    if (statsEl) observer.observe(statsEl);
}

function initFilters() {
    var btns = document.querySelectorAll('.filter-btn');
    var cards = document.querySelectorAll('.pkg-card');

    btns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            btns.forEach(function(b) { b.classList.remove('active'); });
            btn.classList.add('active');

            var filter = btn.getAttribute('data-filter');

            cards.forEach(function(card) {
                var cat = card.getAttribute('data-category');
                if (filter === 'all' || cat === filter) {
                    card.style.display = '';
                    card.style.animation = 'fadeUp 0.5s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

function initContactForm() {
    var form = document.getElementById('contactForm');
    if (!form) return;

    var fields = ['fname', 'lname', 'cemail', 'cphone', 'cdestino', 'cmessage'];

    fields.forEach(function(id) {
        var el = document.getElementById(id);
        if (el) {
            el.addEventListener('input', function() { validateField(id); });
            el.addEventListener('blur', function() { validateField(id); });
        }
    });

    var agree = document.getElementById('cagree');
    if (agree) {
        agree.addEventListener('change', function() { validateField('cagree'); });
    }

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        var allOk = true;

        fields.forEach(function(id) {
            if (!validateField(id)) allOk = false;
        });

        if (!validateField('cagree')) allOk = false;

        if (allOk) {
            var name = document.getElementById('fname').value;
            var lname = document.getElementById('lname').value;
            var email = document.getElementById('cemail').value;
            var destinoEl = document.getElementById('cdestino');
            var destino = destinoEl.options[destinoEl.selectedIndex].text;
            var viajeros = document.getElementById('cviajeros').value;
            var mensaje = document.getElementById('cmessage').value;

            toast('Mensaje enviado correctamente', 'success');

            alert(
                '¡Gracias ' + name + ' ' + lname + '!\n\n' +
                'Hemos recibido tu consulta sobre: ' + destino + '\n' +
                'Viajeros: ' + viajeros + '\n' +
                'Email de contacto: ' + email + '\n\n' +
                'Nuestro equipo te responderá en las próximas 24 horas.\n' +
                '¡Prepárate para una aventura increíble!'
            );

            form.reset();
            fields.forEach(function(id) {
                var f = document.getElementById(id);
                if (f) f.classList.remove('valid', 'invalid');
                var err = document.getElementById(id + 'Error');
                if (err) err.textContent = '';
            });
            document.getElementById('charNum').textContent = '0';
        } else {
            toast('Por favor corrige los errores del formulario', 'error');
        }
    });

    var resetBtn = document.getElementById('resetBtn');
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            setTimeout(function() {
                fields.forEach(function(id) {
                    var f = document.getElementById(id);
                    if (f) f.classList.remove('valid', 'invalid');
                    var err = document.getElementById(id + 'Error');
                    if (err) err.textContent = '';
                });
                document.getElementById('charNum').textContent = '0';
                toast('Formulario limpiado', 'info');
            }, 50);
        });
    }
}

function validateField(id) {
    var field = document.getElementById(id);
    var errEl = document.getElementById(id + 'Error');
    if (!field || !errEl) return false;

    var val = field.value.trim();
    var ok = true;
    var msg = '';

    switch (id) {
        case 'fname':
            if (!val) { ok = false; msg = 'El nombre es obligatorio'; }
            else if (val.length < 2) { ok = false; msg = 'Mínimo 2 caracteres'; }
            else if (val.length > 40) { ok = false; msg = 'Máximo 40 caracteres'; }
            else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s'-]+$/.test(val)) { ok = false; msg = 'Solo letras permitidas'; }
            break;

        case 'lname':
            if (!val) { ok = false; msg = 'El apellido es obligatorio'; }
            else if (val.length < 2) { ok = false; msg = 'Mínimo 2 caracteres'; }
            else if (val.length > 40) { ok = false; msg = 'Máximo 40 caracteres'; }
            else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s'-]+$/.test(val)) { ok = false; msg = 'Solo letras permitidas'; }
            break;

        case 'cemail':
            if (!val) { ok = false; msg = 'El correo es obligatorio'; }
            else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) { ok = false; msg = 'Formato de correo inválido'; }
            else if (!/\.[a-zA-Z]{2,}$/.test(val)) { ok = false; msg = 'Dominio inválido'; }
            break;

        case 'cphone':
            if (!val) { ok = false; msg = 'El teléfono es obligatorio'; }
            else {
                var clean = val.replace(/[\s\-\(\)\+]/g, '');
                if (!/^\d{7,15}$/.test(clean)) { ok = false; msg = '7 a 15 dígitos requeridos'; }
                else if (/^(.)\1{6,}$/.test(clean)) { ok = false; msg = 'Número no válido'; }
            }
            break;

        case 'cdestino':
            if (!val) { ok = false; msg = 'Selecciona un destino'; }
            break;

        case 'cviajeros':
            var numVal = parseInt(val);
            if (!val) { ok = false; msg = 'Indica el número de viajeros'; }
            else if (isNaN(numVal) || numVal < 1) { ok = false; msg = 'Mínimo 1 viajero'; }
            else if (numVal > 50) { ok = false; msg = 'Máximo 50 viajeros'; }
            break;

        case 'cmessage':
            if (!val) { ok = false; msg = 'El mensaje es obligatorio'; }
            else if (val.length < 15) { ok = false; msg = 'Mínimo 15 caracteres'; }
            else if (val.length > 600) { ok = false; msg = 'Máximo 600 caracteres'; }
            else if (!/[.!?]$/.test(val.trim())) { ok = false; msg = 'Termina con puntuación'; }
            break;

        case 'cagree':
            if (!document.getElementById('cagree').checked) {
                ok = false;
                msg = 'Debes aceptar los términos';
            }
            break;
    }

    if (ok) {
        field.classList.remove('invalid');
        field.classList.add('valid');
        errEl.textContent = '';
    } else {
        field.classList.remove('valid');
        field.classList.add('invalid');
        errEl.textContent = msg;
    }

    return ok;
}

function initCharCounter() {
    var ta = document.getElementById('cmessage');
    var counter = document.getElementById('charNum');
    if (!ta || !counter) return;

    ta.addEventListener('input', function() {
        counter.textContent = this.value.length;
    });
}

function initCardGlow() {
    var cards = document.querySelectorAll('.dest-card, .pkg-card');
    cards.forEach(function(card) {
        card.addEventListener('mouseenter', function() {
            var color = this.getAttribute('data-hover');
            if (color) this.style.borderColor = color;
        });
        card.addEventListener('mouseleave', function() {
            this.style.borderColor = '';
        });
    });
}

function bookPackage(name) {
    toast('Reservando: ' + name, 'success');

    setTimeout(function() {
        alert(
            'Has seleccionado: ' + name + '\n\n' +
            'Por favor completa el formulario de contacto\n' +
            'para finalizar tu reservación.\n\n' +
            '¡Tu aventura te espera!'
        );
        window.location.href = 'contacto.html';
    }, 800);
}

function toast(message, type) {
    type = type || 'info';
    var box = document.getElementById('toastBox');
    if (!box) return;

    var el = document.createElement('div');
    el.className = 'toast-msg toast-' + type;
    el.textContent = message;
    box.appendChild(el);

    setTimeout(function() {
        el.classList.add('toast-out');
        setTimeout(function() {
            if (el.parentElement) el.remove();
        }, 400);
    }, 3000);
}