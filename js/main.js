/* ════════════════════════════════════════════════
   DEM Remodeling Group — main.js
   Bilingual (EN/ES), form, animations, FAQ
════════════════════════════════════════════════ */

// ── TRANSLATIONS ──────────────────────────────
const T = {
  en: {
    nav_services: 'Services', nav_about: 'About', nav_reviews: 'Reviews',
    nav_faq: 'FAQ', nav_cta: 'Free Quote',
    hero_eyebrow: 'Miami-Dade &amp; Broward, Florida',
    hero_title: 'Impact Windows &amp; Doors<br>Installation in <em>Miami</em>',
    hero_sub: 'Licensed, NOA-certified specialists serving South Florida since 2009. Residential &amp; commercial impact windows, doors, and full remodeling services.',
    hero_btn1: 'Get a Free Quote →', hero_btn2: 'Our Services',
    hero_t1: 'Florida Licensed', hero_t2: 'NOA Certified',
    hero_t3: 'Free Estimates', hero_t4: 'No Credit Financing',
    badge_years: 'Years',
    stat1: 'Years of Experience', stat2: 'Completed Projects',
    stat3: 'Installation Guarantee', stat4: 'Counties Served',
    tb1_title: 'Florida Licensed &amp; Insured', tb1_sub: 'State-certified contractor',
    tb2_title: 'Miami-Dade NOA Approved', tb2_sub: 'Code-compliant products',
    tb3_title: '800+ Projects Completed', tb3_sub: 'Since 2009 in South Florida',
    tb4_title: 'Financing Available', tb4_sub: 'No credit required',
    tb5_title: 'Bilingual Service', tb5_sub: 'English &amp; Spanish',
    srv_eyebrow: 'What We Do',
    srv_title: 'Our <em>Services</em>',
    srv_desc: 'Complete impact window, door, and remodeling solutions with the highest standards in the Miami market.',
    srv_quote: 'Get a Quote →',
    srv1_tag: 'Residential · Commercial', srv1_name: 'Impact Windows',
    srv1_desc: 'Hurricane-rated, NOA-approved impact windows for homes and businesses throughout Miami-Dade and Broward County.',
    srv2_tag: 'Entry · Sliding', srv2_name: 'Impact Doors',
    srv2_desc: 'Entry doors and sliding glass doors built to meet Florida\'s strictest hurricane and impact standards.',
    srv3_tag: 'Interior · Exterior', srv3_name: 'General Remodeling',
    srv3_desc: 'Full interior and exterior renovation services for Miami homes and commercial spaces, delivered with craftsmanship and warranty.',
    about_eyebrow: 'About Us',
    about_title: 'Miami\'s Impact Window<br>&amp; Door <em>Experts</em><br>Since 2009',
    about_desc: 'We are a family-owned business with over 15 years serving Miami-Dade and Broward County. Specialized in impact windows, doors, and full remodeling with professional installation and a total labor and materials warranty.',
    about_li1: 'Licensed and certified in the State of Florida',
    about_li2: 'Miami-Dade NOA approved products on every job',
    about_li3: 'Financing available — no credit required',
    about_li4: 'Full labor and materials warranty',
    about_li5: 'Bilingual service — English &amp; Spanish',
    about_li6: 'Permits handled — we manage the entire process',
    about_btn: 'Talk to Us Today →',
    abb_l: 'Est.',
    proc_eyebrow: 'How It Works',
    proc_title: 'Simple <em>Process,</em><br>Exceptional Results',
    step1_title: 'Free Consultation',
    step1_desc: 'Contact us and we\'ll schedule a free in-home assessment at your convenience. No pressure, no commitment.',
    step2_title: 'Custom Proposal',
    step2_desc: 'We provide a detailed written quote with materials, timeline, and pricing. We also handle permits on your behalf.',
    step3_title: 'Professional Installation',
    step3_desc: 'Our certified technicians complete the installation efficiently. We respect your home and clean up after every job.',
    step4_title: 'Warranty &amp; Support',
    step4_desc: 'Every project comes with a full labor and materials warranty. We stand behind our work — always available after the job.',
    test_eyebrow: 'What They Say',
    test_title: '<em>Happy</em> Clients',
    test1: '"Excellent work. They installed all the windows in my house in one day. The team was very professional and the result was perfect. Highly recommended."',
    test2: '"I had been looking for a trustworthy company for months. The price was fair, the quality incredible, and they met the promised timeline. I will definitely call them again."',
    test3: '"They installed windows and the front door. You can notice the difference in noise and temperature right away. The process was easy, no complications. Excellent service."',
    faq_eyebrow: 'Common Questions',
    faq_title: 'Frequently Asked <em>Questions</em>',
    faq_desc: 'Everything you need to know about impact windows and doors in Miami-Dade and Broward County.',
    faq_q1: 'How much do impact windows cost in Miami?',
    faq_a1: 'Impact window costs in Miami typically range from $800 to $1,500 per window installed, depending on size, style, and frame material. Whole-home projects average $8,000–$20,000. DEM Remodeling Group offers free in-home estimates and flexible financing with no credit required.',
    faq_q2: 'Are impact windows required in Miami-Dade?',
    faq_a2: 'Yes. Miami-Dade County has some of the strictest building codes in the nation. All new construction and major renovations require hurricane-rated windows and doors meeting Miami-Dade NOA standards. Impact windows are the most popular and practical compliant solution.',
    faq_q3: 'Do I need a permit to install impact windows in Florida?',
    faq_a3: 'Yes, a permit is required to install impact windows and doors in Florida. DEM Remodeling Group manages the entire permitting process for you — it\'s included in our full-service installation at no extra charge.',
    faq_q4: 'How long does impact window installation take?',
    faq_a4: 'A typical residential installation takes 1 to 3 days depending on the number of windows. Single replacements can often be completed in a few hours. Our team minimizes disruption and cleans up completely after every job.',
    faq_q5: 'What is Miami-Dade NOA approval?',
    faq_a5: 'NOA stands for Notice of Acceptance, issued by Miami-Dade County\'s Product Control Section. It certifies that windows and doors meet the stringent wind resistance and impact requirements of the South Florida Building Code. All products we install carry valid NOA approval.',
    faq_q6: 'Do you offer financing for impact windows?',
    faq_a6: 'Yes. We offer flexible financing options with no credit required. Every Miami homeowner deserves hurricane protection. Contact us to discuss available financing plans during your free consultation.',
    contact_eyebrow: 'Contact Us',
    contact_title: 'Free Quote.<br><em>No Commitment.</em><br>Fast Response.',
    contact_sub: 'We respond within 24 hours. Bilingual service — English &amp; Spanish.',
    ci_phone: 'Phone', ci_email: 'Email', ci_area: 'Service Area',
    ci_area_v: 'Miami-Dade &amp; Broward, FL',
    ci_hours: 'Hours', ci_hours_v: 'Mon – Sat, 8 AM – 6 PM',
    form_title: 'Tell Us About Your Project',
    f_name: 'Name', f_name_ph: 'Your name',
    f_phone: 'Phone', f_phone_ph: '(305) 000-0000',
    f_email: 'Email', f_email_ph: 'you@email.com',
    f_service: 'Service of Interest',
    f_opt0: 'Select a service', f_opt1: 'Impact Windows', f_opt2: 'Impact Doors',
    f_opt3: 'General Remodeling', f_opt4: 'Installation / Repair', f_opt5: 'Other',
    f_msg: 'Project Description', f_msg_ph: 'How many windows? Property type? Do you have measurements?',
    f_btn: 'Send Request →', f_sending: 'Sending...', f_success: 'Message sent! We\'ll contact you within 24 hours.',
    f_err_name: 'Please enter your name.', f_err_email: 'Please enter a valid email address.',
    footer_tagline: 'Impact Windows &amp; Doors<br>Miami-Dade &amp; Broward, Florida',
    footer_services_title: 'Services', footer_company_title: 'Company', footer_contact_title: 'Contact',
    footer_l1: 'Impact Windows', footer_l2: 'Impact Doors', footer_l3: 'General Remodeling',
    footer_about: 'About Us', footer_process: 'How It Works', footer_faq: 'FAQ', footer_privacy: 'Privacy Policy',
    footer_copy: '© 2025 DEM Remodeling Group. All rights reserved.',
    footer_lic: 'Florida Licensed Contractor · Miami-Dade NOA Certified'
  },

  es: {
    nav_services: 'Servicios', nav_about: 'Nosotros', nav_reviews: 'Opiniones',
    nav_faq: 'FAQ', nav_cta: 'Cotización',
    hero_eyebrow: 'Miami-Dade &amp; Broward, Florida',
    hero_title: 'Instalación de Ventanas<br>y Puertas de <em>Impacto</em> en Miami',
    hero_sub: 'Especialistas certificados NOA sirviendo el Sur de Florida desde 2009. Ventanas, puertas de impacto y remodelación para hogares y negocios.',
    hero_btn1: 'Solicitar cotización gratis →', hero_btn2: 'Ver servicios',
    hero_t1: 'Licenciados en Florida', hero_t2: 'Certificados NOA',
    hero_t3: 'Estimados gratis', hero_t4: 'Financiamiento sin crédito',
    badge_years: 'Años',
    stat1: 'Años de experiencia', stat2: 'Proyectos completados',
    stat3: 'Garantía de instalación', stat4: 'Condados atendidos',
    tb1_title: 'Licenciados e Asegurados en FL', tb1_sub: 'Contratista certificado estatal',
    tb2_title: 'Aprobados NOA Miami-Dade', tb2_sub: 'Productos conformes al código',
    tb3_title: '+800 Proyectos Completados', tb3_sub: 'Desde 2009 en el Sur de Florida',
    tb4_title: 'Financiamiento Disponible', tb4_sub: 'Sin crédito requerido',
    tb5_title: 'Servicio Bilingüe', tb5_sub: 'Inglés y Español',
    srv_eyebrow: 'Lo que hacemos',
    srv_title: 'Nuestros <em>Servicios</em>',
    srv_desc: 'Soluciones completas en ventanas, puertas y remodelación con los más altos estándares del mercado de Miami.',
    srv_quote: 'Cotizar →',
    srv1_tag: 'Residencial · Comercial', srv1_name: 'Ventanas de Impacto',
    srv1_desc: 'Ventanas de impacto con aprobación NOA para hogares y negocios en Miami-Dade y Broward County.',
    srv2_tag: 'Entrada · Corrediza', srv2_name: 'Puertas de Impacto',
    srv2_desc: 'Puertas de entrada y corredizas construidas para cumplir los estándares más estrictos de Florida contra huracanes.',
    srv3_tag: 'Interior · Exterior', srv3_name: 'Remodelación General',
    srv3_desc: 'Servicios completos de renovación interior y exterior para hogares y espacios comerciales en Miami, con garantía total.',
    about_eyebrow: 'Sobre nosotros',
    about_title: 'Expertos en Ventanas<br>y Puertas de <em>Impacto</em><br>en Miami desde 2009',
    about_desc: 'Somos una empresa familiar con más de 15 años sirviendo a Miami-Dade y Broward County. Especializados en ventanas, puertas de impacto y remodelación con instalación profesional y garantía total de mano de obra y materiales.',
    about_li1: 'Certificados y licenciados en el Estado de Florida',
    about_li2: 'Productos aprobados por Miami-Dade NOA en cada trabajo',
    about_li3: 'Financiamiento disponible — sin crédito requerido',
    about_li4: 'Garantía completa de mano de obra y materiales',
    about_li5: 'Servicio bilingüe — español e inglés',
    about_li6: 'Permisos incluidos — manejamos todo el proceso',
    about_btn: 'Habla con nosotros →',
    abb_l: 'Est.',
    proc_eyebrow: 'Cómo trabajamos',
    proc_title: 'Proceso <em>Simple,</em><br>Resultados Excepcionales',
    step1_title: 'Consulta Gratuita',
    step1_desc: 'Contáctanos y agendaremos una visita de evaluación sin costo en tu hogar. Sin presión, sin compromiso.',
    step2_title: 'Propuesta Personalizada',
    step2_desc: 'Te entregamos una cotización detallada por escrito con materiales, plazo y precio. Nosotros gestionamos los permisos.',
    step3_title: 'Instalación Profesional',
    step3_desc: 'Nuestros técnicos certificados completan la instalación de forma eficiente. Respetamos tu hogar y limpiamos después de cada trabajo.',
    step4_title: 'Garantía y Soporte',
    step4_desc: 'Cada proyecto incluye garantía completa de mano de obra y materiales. Respaldamos nuestro trabajo, siempre disponibles.',
    test_eyebrow: 'Lo que dicen',
    test_title: 'Clientes <em>Satisfechos</em>',
    test1: '"Excelente trabajo. Instalaron todas las ventanas de mi casa en un día. El equipo fue muy profesional y el resultado quedó perfecto. Totalmente recomendados."',
    test2: '"Llevaba meses buscando una empresa de confianza. El precio fue justo, la calidad increíble y cumplieron con el tiempo prometido. Sin duda los llamo de nuevo."',
    test3: '"Pusieron ventanas y la puerta de entrada. Se nota la diferencia en ruido y temperatura. El proceso fue muy fácil, sin complicaciones. Excelente servicio."',
    faq_eyebrow: 'Preguntas frecuentes',
    faq_title: 'Preguntas <em>Frecuentes</em>',
    faq_desc: 'Todo lo que necesitas saber sobre ventanas y puertas de impacto en Miami-Dade y Broward County.',
    faq_q1: '¿Cuánto cuestan las ventanas de impacto en Miami?',
    faq_a1: 'El costo de ventanas de impacto en Miami va de $800 a $1,500 por ventana instalada, según el tamaño, estilo y material del marco. Proyectos completos de hogares promedian entre $8,000 y $20,000. DEM Remodeling Group ofrece estimados gratuitos y financiamiento sin crédito requerido.',
    faq_q2: '¿Son obligatorias las ventanas de impacto en Miami-Dade?',
    faq_a2: 'Sí. Miami-Dade County tiene algunos de los códigos de construcción más estrictos del país. Toda construcción nueva y renovación mayor requiere ventanas y puertas con clasificación para huracanes que cumplan con las normas NOA de Miami-Dade. Las ventanas de impacto son la solución más popular y práctica.',
    faq_q3: '¿Necesito permiso para instalar ventanas de impacto en Florida?',
    faq_a3: 'Sí, se requiere un permiso para instalar ventanas y puertas de impacto en Florida. DEM Remodeling Group gestiona todo el proceso de permisos por ti — está incluido en nuestra instalación de servicio completo sin costo adicional.',
    faq_q4: '¿Cuánto tiempo tarda la instalación de ventanas de impacto?',
    faq_a4: 'Una instalación residencial típica toma de 1 a 3 días según el número de ventanas. Reemplazos individuales pueden completarse en pocas horas. Nuestro equipo minimiza las molestias y limpia completamente después de cada trabajo.',
    faq_q5: '¿Qué es la aprobación NOA de Miami-Dade?',
    faq_a5: 'NOA significa Notice of Acceptance (Aviso de Aceptación), emitido por la Sección de Control de Productos del Condado de Miami-Dade. Certifica que ventanas y puertas cumplen los estrictos requisitos de resistencia al viento e impacto del Código de Construcción del Sur de Florida. Todos los productos que instalamos tienen aprobación NOA vigente.',
    faq_q6: '¿Ofrecen financiamiento para ventanas de impacto?',
    faq_a6: 'Sí. Ofrecemos opciones de financiamiento flexible sin crédito requerido. Todo propietario en Miami merece protección contra huracanes. Contáctanos para conocer los planes de financiamiento disponibles durante tu consulta gratuita.',
    contact_eyebrow: 'Contáctanos',
    contact_title: 'Cotización Gratis.<br><em>Sin Compromiso.</em><br>Respuesta Rápida.',
    contact_sub: 'Respondemos en menos de 24 horas. Atención en español e inglés.',
    ci_phone: 'Teléfono', ci_email: 'Email', ci_area: 'Área de servicio',
    ci_area_v: 'Miami-Dade &amp; Broward, FL',
    ci_hours: 'Horario', ci_hours_v: 'Lun – Sáb, 8 AM – 6 PM',
    form_title: 'Cuéntanos sobre tu proyecto',
    f_name: 'Nombre', f_name_ph: 'Tu nombre',
    f_phone: 'Teléfono', f_phone_ph: '(305) 000-0000',
    f_email: 'Email', f_email_ph: 'tu@email.com',
    f_service: 'Servicio de interés',
    f_opt0: 'Selecciona un servicio', f_opt1: 'Ventanas de impacto', f_opt2: 'Puertas de impacto',
    f_opt3: 'Remodelación general', f_opt4: 'Instalación / Reparación', f_opt5: 'Otro',
    f_msg: 'Descripción del proyecto', f_msg_ph: '¿Cuántas ventanas? ¿Tipo de propiedad? ¿Tienes medidas?',
    f_btn: 'Enviar solicitud →', f_sending: 'Enviando...', f_success: '¡Mensaje enviado! Te contactaremos en menos de 24 horas.',
    f_err_name: 'Por favor ingresa tu nombre.', f_err_email: 'Por favor ingresa un email válido.',
    footer_tagline: 'Ventanas y Puertas de Impacto<br>Miami-Dade &amp; Broward, Florida',
    footer_services_title: 'Servicios', footer_company_title: 'Empresa', footer_contact_title: 'Contacto',
    footer_l1: 'Ventanas de Impacto', footer_l2: 'Puertas de Impacto', footer_l3: 'Remodelación General',
    footer_about: 'Nosotros', footer_process: 'Cómo trabajamos', footer_faq: 'FAQ', footer_privacy: 'Política de Privacidad',
    footer_copy: '© 2025 DEM Remodeling Group. Todos los derechos reservados.',
    footer_lic: 'Contratista Licenciado en Florida · Certificado NOA Miami-Dade'
  }
};

// ── APPLY LANGUAGE ─────────────────────────────
function applyLang(lang) {
  const d = T[lang];
  if (!d) return;

  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (d[key] !== undefined) el.innerHTML = d[key];
  });

  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (d[key] !== undefined) el.placeholder = d[key];
  });

  // Update page title + meta description
  document.title = lang === 'es'
    ? 'Ventanas y Puertas de Impacto Miami | DEM Remodeling Group'
    : 'Impact Windows & Doors Miami | DEM Remodeling Group';
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.content = lang === 'es'
      ? 'Especialistas en ventanas y puertas de impacto en Miami-Dade, Florida. +15 años, +800 proyectos, certificados NOA. Cotización gratis.'
      : "Miami's trusted impact window & door specialists. Licensed, NOA certified, 800+ projects, 15+ years. Get your free quote today.";
  }

  // Toggle lang buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive.toString());
  });

  localStorage.setItem('dem-lang', lang);
}

// ── NAVBAR SCROLL ──────────────────────────────
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

// ── MOBILE MENU ────────────────────────────────
const navToggle = document.getElementById('nav-toggle');
const navLinks  = document.getElementById('nav-links');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open.toString());
  });
  // Close on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
  // Close on outside click
  document.addEventListener('click', e => {
    if (!navbar.contains(e.target)) {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// ── LANGUAGE BUTTONS ───────────────────────────
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLang(btn.dataset.lang));
});

// ── SCROLL ANIMATIONS ──────────────────────────
const animObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      animObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.anim').forEach(el => animObserver.observe(el));

// ── FAQ ACCORDION ──────────────────────────────
document.querySelectorAll('.faq-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    const answerId = btn.getAttribute('aria-controls');
    const answer   = document.getElementById(answerId);

    // Close all others
    document.querySelectorAll('.faq-btn').forEach(other => {
      if (other !== btn) {
        other.setAttribute('aria-expanded', 'false');
        const oid = other.getAttribute('aria-controls');
        const oAns = document.getElementById(oid);
        if (oAns) oAns.hidden = true;
      }
    });

    // Toggle current
    btn.setAttribute('aria-expanded', (!expanded).toString());
    if (answer) answer.hidden = expanded;
  });
});

// ── CONTACT FORM ───────────────────────────────
// ┌─────────────────────────────────────────────┐
// │  SETUP INSTRUCTIONS:                        │
// │  1. Go to https://formspree.io              │
// │  2. Sign up for free (no credit card)       │
// │  3. Create a new form                       │
// │  4. Copy your Form ID (e.g. "xpwzkbvj")    │
// │  5. Replace YOUR_FORM_ID below with it      │
// │  Submissions will arrive in your email.     │
// └─────────────────────────────────────────────┘
const FORMSPREE_ID = 'mrerlkby';
const FORMSPREE_URL = `https://formspree.io/f/${FORMSPREE_ID}`;

const form       = document.getElementById('contact-form');
const submitBtn  = document.getElementById('submit-btn');
const btnText    = submitBtn?.querySelector('.btn-text');
const btnLoading = submitBtn?.querySelector('.btn-loading');
const formSuccess = document.getElementById('form-success');

function validateForm() {
  const lang = localStorage.getItem('dem-lang') || 'en';
  const d = T[lang];
  let valid = true;

  const nameField  = document.getElementById('nombre');
  const emailField = document.getElementById('email');
  const nameError  = nameField?.nextElementSibling;
  const emailError = emailField?.nextElementSibling;

  // Reset errors
  [nameField, emailField].forEach(f => { if (f) f.classList.remove('error'); });
  [nameError, emailError].forEach(e => { if (e) e.textContent = ''; });

  if (nameField && !nameField.value.trim()) {
    nameField.classList.add('error');
    if (nameError) nameError.textContent = d.f_err_name;
    valid = false;
  }
  if (emailField) {
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(emailField.value.trim())) {
      emailField.classList.add('error');
      if (emailError) emailError.textContent = d.f_err_email;
      valid = false;
    }
  }
  return valid;
}

function setLoading(loading) {
  if (!submitBtn) return;
  submitBtn.disabled = loading;
  if (btnText)    btnText.hidden    = loading;
  if (btnLoading) btnLoading.hidden = !loading;
}

if (form) {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);

    try {
      if (FORMSPREE_ID === 'YOUR_FORM_ID') {
        // Demo mode: simulate success when ID not set
        await new Promise(r => setTimeout(r, 1200));
        if (formSuccess) { formSuccess.hidden = false; formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
        form.reset();
      } else {
        const data = new FormData(form);
        const res  = await fetch(FORMSPREE_URL, {
          method: 'POST',
          body: data,
          headers: { 'Accept': 'application/json' }
        });
        if (res.ok) {
          if (formSuccess) { formSuccess.hidden = false; formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
          form.reset();
        } else {
          throw new Error('Server error');
        }
      }
    } catch {
      const lang = localStorage.getItem('dem-lang') || 'en';
      alert(lang === 'es'
        ? 'Hubo un error al enviar. Por favor llámanos al (728) 207-7911.'
        : 'There was an error sending. Please call us at (728) 207-7911.');
    } finally {
      setLoading(false);
    }
  });
}

// ── INIT ──────────────────────────────────────
const savedLang = localStorage.getItem('dem-lang') || 'en';
applyLang(savedLang);
