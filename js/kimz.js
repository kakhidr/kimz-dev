/* ============================================================================
   KiMZ.Dev — interactions
   Sticky nav · mobile menu · scroll reveal · EN/AR i18n · custom dropdown
   · count-up · ember canvas · contact form · footer year
   All motion is reduced-motion aware.
   ============================================================================ */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var GOLD = "#D89D2A";

  /* ---------- Sticky navbar ---------- */
  var navbar = document.querySelector(".navbar");
  function onScroll() {
    if (window.scrollY > 24) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("nav-menu");
  var mobileNav = window.matchMedia("(max-width: 760px)");
  function syncMenuHidden() {
    /* The menu is always visible on desktop, so aria-hidden must not remove it
       from assistive tech there; only the collapsed mobile panel is hidden. */
    if (mobileNav.matches) menu.setAttribute("aria-hidden", String(!menu.classList.contains("open")));
    else menu.removeAttribute("aria-hidden");
  }
  function setMenu(open) {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    syncMenuHidden();
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(!menu.classList.contains("open"));
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
    mobileNav.addEventListener("change", function () {
      if (mobileNav.matches) syncMenuHidden();
      else setMenu(false);
    });
    syncMenuHidden();
  }

  /* ---------- Scroll reveal (one-time) ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  function fire(el) {
    el.classList.add("in");
    var counters = el.querySelectorAll("[data-count]");
    Array.prototype.forEach.call(counters, countUp);
  }
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(fire);
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { fire(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Count-up ---------- */
  function countUp(el) {
    if (el.dataset.done) return;
    el.dataset.done = "1";
    var target = parseFloat(el.getAttribute("data-count"));
    if (reduce) { el.firstChild ? (el.childNodes[0].nodeValue = String(target)) : (el.textContent = target); return; }
    var dur = 1200, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var val = Math.floor((1 - Math.pow(1 - p, 3)) * target);
      el.childNodes[0].nodeValue = String(val);
      if (p < 1) requestAnimationFrame(step);
      else el.childNodes[0].nodeValue = String(target);
    }
    el.childNodes[0].nodeValue = "0";
    requestAnimationFrame(step);
  }

  /* ---------- EN / AR i18n ---------- */
  var AR = {
    "nav.home": "الرئيسية", "nav.about": "نبذة", "nav.experience": "الخبرة", "nav.training": "التدريب",
    "nav.skills": "المهارات", "nav.blog": "المدونة", "nav.contact": "تواصل", "nav.cta": "احجز جلسة",

    "hero.eyebrow": "كريم خضر · مدرّب الذكاء الاصطناعي والأمن السيبراني",
    "hero.h1a": "أُبسّط التقنيات المعقّدة إلى", "hero.h1b": "مهارات عمليّة",
    "hero.lede": "تدريب عملي في الذكاء الاصطناعي والأمن السيبراني والسحابة، مبني على أكثر من 20 عامًا من هندسة الأنظمة المؤسسية — للطلاب والجامعات والمؤسسات.",
    "hero.tagline": "تعلّم. ابْنِ. أمِّن.",
    "hero.cta1": "استكشف التدريب", "hero.cta2": "شاهد على يوتيوب",
    "hero.m1": "الذكاء الاصطناعي", "hero.m2": "الأمن السيبراني", "hero.m3": "الحوسبة السحابية",
    "hero.m4": "ثنائي اللغة", "hero.m5": "دبلن · عن بُعد",
    "hero.panel": "لمحة سريعة", "hero.s1l": "عامًا في التقنية", "hero.s2l": "ماجستير أمن سيبراني",
    "hero.s3l": "برامج مُقدَّمة", "hero.s4l": "خفض الجهد اليدوي", "hero.s5l": "تقديم ثنائي اللغة", "hero.status": "متاح لتدريب جديد",
    "hero.scroll": "مرّر للأسفل",

    "about.eyebrow": "نبذة", "about.h2": "مهندس يُدرّب — لا يُلقّن فقط",
    "about.p1": "أنا كريم خضر، ويعرفني كثيرون باسم كيمز. أعمل مهندس خدمات أوّل في مايكروسوفت بخبرة تتجاوز 20 عامًا في التقنية وعمليات السحابة والأمن السيبراني والأتمتة.",
    "about.p2": "أحمل ماجستير الأمن السيبراني بمرتبة الشرف الأولى (النتيجة الإجمالية: 82٪)، وصمّمتُ تدفّقات عمل مدعومة بالذكاء الاصطناعي قلّلت الجهد اليدوي المتكرّر بنحو 60–70٪. بدأتُ مسيرتي مُحاضِرًا جامعيًّا، ولم يفارقني شغف التعليم منذ ذلك الحين.",
    "about.chip1": "دبلن، أيرلندا", "about.chip2": "عربي · إنجليزي", "about.chip3": "ماجستير بمرتبة الشرف الأولى",
    "about.badgel": "عامًا في التقنية",

    "exp.eyebrow": "الخبرة", "exp.h2": "عشرون عامًا من التطبيق العملي",
    "exp.sub": "خبرة إنتاجية حقيقية تُغذّي كل جلسة أُقدّمها — لا نظريات مجرّدة.",
    "exp.roles": "المسيرة المهنية", "exp.edu": "التعليم والبحث",
    "exp.r1": "مهندس خدمات أول", "exp.r2": "مهندس خدمات II", "exp.r3": "مهندس خدمات",
    "exp.r4": "مهندس تشغيل", "exp.r5": "مدرب تقني",
    "exp.n1": "الحفاظ على موثوقية الخدمات السحابية على نطاق واسع، وقيادة الحوادث في أحرج اللحظات، مع ترك المهام المتكررة للذكاء الاصطناعي.",
    "exp.n2": "سنوات عميقة في هندسة الخدمات — صقل الاستجابة للحوادث وبناء مراقبة تكشف المشكلات قبل أن يشعر بها أحد.",
    "exp.n3": "حيث أصبحت موثوقية التشغيل غريزة — إبقاء الأنظمة مستقرة حين يعتمد عليها الآلاف.",
    "exp.n4": "عقد من إدارة الشبكات والخدمات التي كان يجب ألا تتوقف — الأساس الذي ما زال يشكّل نظرتي إلى المرونة.",
    "exp.n5": "أول أدواري، والدور الذي رسم المسار — اكتشفتُ شغفي بجعل الأفكار المعقدة تتّضح أخيرًا.",
    "exp.e1r": "ماجستير في الأمن السيبراني والثقة والخصوصية",
    "exp.e1n": "تخرّجتُ بمرتبة الشرف الأولى بمعدل 82%، مع رسالة بتقدير 91% حول تعلّم الآلة العدائي في كشف الاختراقات.",
    "exp.e2r": "بكالوريوس هندسة الإلكترونيات والاتصالات",
    "exp.e2n": "حيث ترسّخت أساسيات الهندسة.",
    "exp.sk": "المهارات المهنية", "exp.skr": "مجموعة مهارات حديثة وعملية",
    "exp.skn": "أدوات العمل التي أستخدمها وأُدرّسها كل يوم — تشمل الذكاء الاصطناعي والسحابة والأمن والأتمتة وتقديم الخدمات:",

    "train.eyebrow": "التدريب", "train.h2": "برامج صمّمتُها وقدّمتُها",
    "train.sub": "نماذج مختارة من برامجي عبر الذكاء الاصطناعي وأمنه والأمن السيبراني والمهارات المهنية — من المدارس إلى قاعات الإدارة.",
    "train.foot1": "بالإضافة إلى برامج مخصّصة للشركات والجامعات — بصيغ مرنة، من ", "train.foot2": "جلسات مدّتها 90 دقيقة", "train.foot3": " إلى معسكرات تدريبية على مدى أيام.",
    "train.footcta": "اطلب برنامجًا مخصّصًا",
    "tc.aisec": "أمن الذكاء الاصطناعي", "tc.lead": "القيادة", "tc.auto": "الأتمتة",
    "tc.career": "المسارات المهنية", "tc.school": "المدارس", "tc.short": "صيغة قصيرة",
    "tc.outline": "عرض المنهج",
    "td.1": "نمذجة التهديدات وتحصين ومراقبة وكلاء الذكاء الاصطناعي المستقلّين في بيئات التشغيل.",
    "td.2": "إلمام عملي بالذكاء الاصطناعي واستراتيجيّته لصنّاع القرار والتنفيذيين.",
    "td.3": "تصميم تدفّقات ذكاء اصطناعي تُقلّل الجهد اليدوي في العمليات الحقيقية.",
    "td.4": "مسار موجَّه للدخول إلى الأمن السيبراني، مُعزَّز بمهارات الذكاء الاصطناعي الحديثة.",
    "td.5": "توعية سيبرانية آمنة وممتعة للمتعلّمين الصغار والمدارس.",
    "td.agentic90": "مقدّمة عملية سريعة لبناء وكلاء الذكاء الاصطناعي وحوكمتها — في جلسة واحدة مدّتها 90 دقيقة.",
    "sk.ai": "الذكاء الاصطناعي والأتمتة", "sk.cyber": "الأمن السيبراني", "sk.cloud": "الحوسبة السحابية",
    "sk.incident": "إدارة الحوادث", "sk.lead": "القيادة والتدريب", "sk.write": "الكتابة التقنية والبحث",
    "lvl.adv": "متقدّم", "lvl.strong": "تطبيق قوي", "lvl.applied": "تطبيقي", "lvl.adv7": "متقدّم · 7+ سنوات",

    "why.eyebrow": "لماذا التعلّم معي", "why.h2": "تدريب تثق به",
    "why.c1t": "هندسة واقعية", "why.c1p": "أكثر من 20 عامًا في تشغيل أنظمة إنتاجية حقيقية — الأمثلة من الميدان لا من الكتب.",
    "why.c2t": "بحث مُثبَت", "why.c2p": "ماجستير أمن سيبراني بمرتبة الشرف الأولى وبحث منشور في تعلّم الآلة العدائي.",
    "why.c3t": "تقديم ثنائي اللغة", "why.c3p": "أُدرّب بطلاقة بالعربية والإنجليزية لجماهير متنوّعة عبر المنطقة والعالم.",
    "why.c4t": "ممارس نشِط", "why.c4p": "ما زلت أعمل مهندسًا يوميًّا — المحتوى مواكب لأحدث الأدوات والتهديدات.",

    "skills.eyebrow": "المهارات", "skills.h2": "خبرة مبنيّة على الأدلّة",
    "skills.sub": "مستويات مُقيَّمة بصدق ومدعومة بالخبرة العملية والبحث.",

    "path.eyebrow": "لمن أُقدّم", "path.h2": "مسارات لكل جمهور",
    "path.p1t": "للطلّاب والأفراد", "path.p1p": "ابدأ مسيرتك في الذكاء الاصطناعي والأمن السيبراني عبر قناة ورشة كيمز على يوتيوب ومعسكرات الانطلاق.",
    "path.p1l": "شاهد على يوتيوب",
    "path.p2t": "للجامعات", "path.p2p": "محاضرات وورش عمل ومناهج تُجهّز الطلاب بمهارات مطلوبة في سوق العمل.",
    "path.p2l": "خطّط لمحاضرة",
    "path.p3t": "للمؤسسات", "path.p3p": "برامج تدريب مخصّصة للفرق ترفع الوعي والجاهزية في الذكاء الاصطناعي والأمن.",
    "path.p3l": "اطلب برنامجًا",

    "contact.eyebrow": "تواصل", "contact.h2": "لنبنِ برنامجك القادم",
    "contact.lede": "أخبرني عن جمهورك وأهدافك، وسأعود إليك بمقترح مناسب.",
    "contact.loc": "دبلن، أيرلندا · متاح عن بُعد",
    "contact.name": "الاسم", "contact.org": "الجهة / المؤسسة", "contact.email": "البريد الإلكتروني",
    "contact.type": "نوع الاستفسار", "contact.msg": "رسالتك",
    "contact.send": "إرسال الطلب", "contact.note": "يتم الإرسال بأمان عبر Web3Forms.", "contact.privacy": "الخصوصية",
    "contact.ph.name": "اسمك الكامل", "contact.ph.org": "الجامعة أو الشركة",
    "contact.ph.email": "you@example.com", "contact.ph.msg": "أخبرني عن جمهورك وأهدافك…",
    "contact.option.placeholder": "اختر نوع الاستفسار",
    "contact.option.lecture": "محاضرة جامعية / جلسة ضيف",
    "contact.option.workshop": "منهج جامعي / ورشة عمل",
    "contact.option.corporate": "تدريب فريق مؤسسي",
    "contact.option.executive": "إحاطة تنفيذية / قيادية في الذكاء الاصطناعي",
    "contact.option.schools": "برنامج للمدارس / الشباب",
    "contact.option.trainer": "تدريب المدرّبين",
    "contact.option.speaking": "تحدّث / بودكاست",
    "contact.option.other": "استفسار آخر",

    "foot.tag": "مساحة للتجربة والتعلّم.", "foot.explore": "استكشف", "foot.connect": "تواصل",
    "foot.rights": "جميع الحقوق محفوظة.",
    "foot.disc": "الآراء والمحتوى التدريبي تخصّني شخصيًّا ولا تمثّل جهة عملي."
  };

  var i18nEls = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  var i18nPh = Array.prototype.slice.call(document.querySelectorAll("[data-i18n-ph]"));
  // cache English originals
  i18nEls.forEach(function (el) { el.setAttribute("data-en", el.textContent); });
  i18nPh.forEach(function (el) { el.setAttribute("data-en-ph", el.getAttribute("placeholder") || ""); });

  var langBtn = document.getElementById("lang-toggle");
  function applyLang(lang) {
    var ar = lang === "ar";
    document.documentElement.lang = ar ? "ar" : "en";
    document.documentElement.dir = ar ? "rtl" : "ltr";
    i18nEls.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      el.textContent = ar ? (AR[key] || el.getAttribute("data-en")) : el.getAttribute("data-en");
    });
    i18nPh.forEach(function (el) {
      var key = el.getAttribute("data-i18n-ph");
      el.setAttribute("placeholder", ar ? (AR[key] || el.getAttribute("data-en-ph")) : el.getAttribute("data-en-ph"));
    });
    document.querySelectorAll(".contact-form select").forEach(function (select) {
      select.dispatchEvent(new Event("kimz:refresh"));
    });
    var captchaWidget = document.querySelector(".h-captcha");
    if (captchaWidget) {
      captchaWidget.setAttribute("data-lang", ar ? "ar" : "en");
      if (window.matchMedia("(max-width: 420px)").matches) {
        captchaWidget.setAttribute("data-size", "compact");
      } else {
        captchaWidget.removeAttribute("data-size");
      }
    }
    if (langBtn) langBtn.textContent = ar ? "EN" : "ع";
    try { localStorage.setItem("kimz-lang", lang); } catch (e) {}
    document.dispatchEvent(new Event("kimz:languagechange"));
  }
  var saved = "en";
  try { saved = localStorage.getItem("kimz-lang") || "en"; } catch (e) {}
  applyLang(saved);
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      applyLang(document.documentElement.dir === "rtl" ? "en" : "ar");
    });
  }

  /* ---------- Custom cross-browser dropdown (ported from DCSH, gold skin) ---------- */
  (function customSelects() {
    var selects = Array.prototype.slice.call(document.querySelectorAll(".contact-form select"));
    selects.forEach(enhance);

    function enhance(sel) {
      var field = sel.closest(".field");
      var label = field ? field.querySelector("label") : null;
      var id = sel.id || ("sel-" + Math.random().toString(36).slice(2));
      var btnId = id + "-btn", menuId = id + "-menu";

      var options = Array.prototype.map.call(sel.options, function (o) {
        return { value: o.value, label: o.textContent, placeholder: o.value === "" };
      });

      var wrap = document.createElement("div");
      wrap.className = "select";
      sel.parentNode.insertBefore(wrap, sel);
      wrap.appendChild(sel);
      sel.setAttribute("tabindex", "-1");
      sel.setAttribute("aria-hidden", "true");
      if (label) sel.setAttribute("aria-label", label.textContent);

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "select-btn";
      btn.id = btnId;
      btn.setAttribute("aria-haspopup", "listbox");
      btn.setAttribute("aria-expanded", "false");
      if (sel.getAttribute("data-required") === "true") btn.setAttribute("aria-required", "true");
      var valueSpan = document.createElement("span");
      valueSpan.className = "select-value";
      btn.appendChild(valueSpan);
      btn.insertAdjacentHTML("beforeend",
        '<svg class="select-caret" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>');

      var menu = document.createElement("ul");
      menu.className = "select-menu";
      menu.id = menuId;
      menu.setAttribute("role", "listbox");
      menu.setAttribute("tabindex", "-1");
      menu.hidden = true;

      if (label) {
        if (!label.id) label.id = id + "-label";
        label.htmlFor = btnId;
        btn.setAttribute("aria-labelledby", label.id + " " + btnId);
        menu.setAttribute("aria-labelledby", label.id);
      }

      var optEls = options.map(function (o, i) {
        var li = document.createElement("li");
        li.className = "select-option";
        li.id = menuId + "-opt-" + i;
        li.setAttribute("role", "option");
        li.setAttribute("aria-selected", "false");
        li.textContent = o.label;
        menu.appendChild(li);
        return li;
      });

      wrap.appendChild(btn);
      wrap.appendChild(menu);

      var activeIndex = sel.selectedIndex < 0 ? 0 : sel.selectedIndex;
      var open = false;

      function renderValue() {
        var o = options[sel.selectedIndex] || options[0];
        valueSpan.textContent = o.label;
        valueSpan.classList.toggle("is-placeholder", !!o.placeholder);
        optEls.forEach(function (el, i) {
          var s = i === sel.selectedIndex;
          el.classList.toggle("is-selected", s);
          el.setAttribute("aria-selected", String(s));
        });
      }
      function syncOptions() {
        Array.prototype.forEach.call(sel.options, function (option, i) {
          if (!options[i] || !optEls[i]) return;
          options[i].label = option.textContent;
          optEls[i].textContent = option.textContent;
        });
        renderValue();
      }
      function setActive(i) {
        i = Math.max(0, Math.min(optEls.length - 1, i));
        activeIndex = i;
        optEls.forEach(function (el, idx) { el.classList.toggle("is-active", idx === i); });
        menu.setAttribute("aria-activedescendant", optEls[i].id);
        optEls[i].scrollIntoView({ block: "nearest" });
      }
      function openMenu() {
        if (open) return;
        open = true;
        wrap.setAttribute("data-open", "");
        menu.hidden = false;
        btn.setAttribute("aria-expanded", "true");
        setActive(sel.selectedIndex < 0 ? 0 : sel.selectedIndex);
        menu.focus();
      }
      function closeMenu(focusBtn) {
        if (!open) return;
        open = false;
        wrap.removeAttribute("data-open");
        menu.hidden = true;
        btn.setAttribute("aria-expanded", "false");
        menu.removeAttribute("aria-activedescendant");
        if (focusBtn !== false) btn.focus();
      }
      function choose(i) {
        sel.selectedIndex = i;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
        closeMenu();
      }

      btn.addEventListener("click", function () { open ? closeMenu() : openMenu(); });
      btn.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
          e.preventDefault(); openMenu();
        }
      });
      menu.addEventListener("keydown", function (e) {
        switch (e.key) {
          case "ArrowDown": e.preventDefault(); setActive(activeIndex + 1); break;
          case "ArrowUp": e.preventDefault(); setActive(activeIndex - 1); break;
          case "Home": e.preventDefault(); setActive(0); break;
          case "End": e.preventDefault(); setActive(optEls.length - 1); break;
          case "Enter": case " ": e.preventDefault(); choose(activeIndex); break;
          case "Escape": e.preventDefault(); closeMenu(); break;
          case "Tab": closeMenu(false); break;
          default:
            if (e.key.length === 1) {
              var ch = e.key.toLowerCase();
              for (var k = 1; k <= optEls.length; k++) {
                var idx = (activeIndex + k) % optEls.length;
                if (options[idx].label.toLowerCase().indexOf(ch) === 0) { setActive(idx); break; }
              }
            }
        }
      });
      optEls.forEach(function (el, i) {
        el.addEventListener("click", function () { choose(i); });
        el.addEventListener("mousemove", function () { setActive(i); });
      });
      document.addEventListener("click", function (e) {
        if (open && !wrap.contains(e.target)) closeMenu(false);
      });
      sel.addEventListener("change", function () {
        btn.removeAttribute("aria-invalid");
        renderValue();
      });
      sel.addEventListener("kimz:refresh", syncOptions);

      renderValue();
    }
  })();

  /* ---------- Contact form ---------- */
  var form = document.getElementById("contact-form");
  if (form) {
    var formButton = form.querySelector('button[type="submit"]');
    var formStatus = form.querySelector(".form-status");
    var enquirySelect = document.getElementById("cf-type");
    var captchaWidget = form.querySelector(".h-captcha");

    var contactMessages = {
      en: {
        sending: "Sending your request…",
        success: "Thank you — your request has been sent. I’ll reply as soon as possible.",
        error: "Your request could not be sent. Please try again or email hello.kimzdev@gmail.com.",
        validation: "Please complete the required fields.",
        enquiry: "Please select an enquiry type.",
        captcha: "Please complete the verification before sending.",
        captchaUnavailable: "Verification could not load. Please refresh the page or email hello.kimzdev@gmail.com."
      },
      ar: {
        sending: "جارٍ إرسال طلبك…",
        success: "شكرًا لك — تم إرسال طلبك وسأرد عليك في أقرب وقت ممكن.",
        error: "تعذّر إرسال طلبك. حاول مرة أخرى أو راسل hello.kimzdev@gmail.com.",
        validation: "يرجى إكمال الحقول المطلوبة.",
        enquiry: "يرجى اختيار نوع الاستفسار.",
        captcha: "يرجى إكمال التحقق قبل الإرسال.",
        captchaUnavailable: "تعذّر تحميل التحقق. حدّث الصفحة أو راسل hello.kimzdev@gmail.com."
      }
    };

    function getContactMessage(key) {
      var lang = document.documentElement.lang === "ar" ? "ar" : "en";
      return contactMessages[lang][key];
    }

    function showFormStatus(messageKey, state) {
      formStatus.dataset.messageKey = messageKey;
      formStatus.textContent = getContactMessage(messageKey);
      formStatus.className = "form-status is-" + state;
      formStatus.hidden = false;
    }

    function setSubmitting(submitting) {
      formButton.disabled = submitting;
      formButton.setAttribute("aria-busy", String(submitting));
      formButton.textContent = submitting
        ? getContactMessage("sending")
        : (document.documentElement.lang === "ar" ? AR["contact.send"] : formButton.getAttribute("data-en"));
    }

    function refreshCaptchaWidget() {
      if (!captchaWidget || !captchaWidget.querySelector("iframe") || !window.hcaptcha) return;
      window.hcaptcha.remove();
      window.hcaptcha.render(captchaWidget, {
        sitekey: captchaWidget.getAttribute("data-sitekey"),
        theme: captchaWidget.getAttribute("data-theme") || "light",
        size: captchaWidget.getAttribute("data-size") || "normal",
        hl: captchaWidget.getAttribute("data-lang") || "en"
      });
    }

    form.addEventListener("invalid", function () {
      showFormStatus("validation", "error");
    }, true);

    document.addEventListener("kimz:languagechange", function () {
      if (!formStatus.hidden && formStatus.dataset.messageKey) {
        formStatus.textContent = getContactMessage(formStatus.dataset.messageKey);
      }
      if (formButton.disabled) setSubmitting(true);
      refreshCaptchaWidget();
    });

    form.addEventListener("submit", async function (e) {
      e.preventDefault();

      formStatus.hidden = true;
      if (!form.checkValidity()) {
        form.reportValidity();
        showFormStatus("validation", "error");
        return;
      }

      if (!enquirySelect.value) {
        var selectButton = form.querySelector(".select-btn");
        selectButton.setAttribute("aria-invalid", "true");
        selectButton.focus();
        showFormStatus("enquiry", "error");
        return;
      }

      var captchaResponse = form.querySelector('textarea[name="h-captcha-response"]');
      if (!captchaResponse) {
        showFormStatus("captchaUnavailable", "error");
        return;
      }
      if (!captchaResponse.value.trim()) {
        showFormStatus("captcha", "error");
        return;
      }

      setSubmitting(true);
      var payload = new FormData(form);
      payload.set("language", document.documentElement.lang);
      payload.set("page_url", window.location.href);

      try {
        var response = await fetch(form.action, {
          method: "POST",
          body: payload,
          headers: { Accept: "application/json" }
        });
        var result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.message || "Web3Forms rejected the submission.");
        }

        form.reset();
        enquirySelect.dispatchEvent(new Event("change", { bubbles: true }));
        if (window.hcaptcha && typeof window.hcaptcha.reset === "function") window.hcaptcha.reset();
        showFormStatus("success", "success");
      } catch (error) {
        console.error("Contact form submission failed:", error);
        if (window.hcaptcha && typeof window.hcaptcha.reset === "function") window.hcaptcha.reset();
        showFormStatus("error", "error");
      } finally {
        setSubmitting(false);
      }
    });
  }

  /* ---------- Ember canvas (cinematic warm motif) ---------- */
  var canvas = document.getElementById("embers");
  if (canvas && !reduce) {
    var ctx = canvas.getContext("2d");
    var W, H, embers = [], DPR = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * DPR; canvas.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      var count = Math.round(Math.min(64, (W * H) / 26000));
      embers = [];
      for (var i = 0; i < count; i++) embers.push(spawn(true));
    }
    function spawn(init) {
      return {
        x: Math.random() * W,
        y: init ? Math.random() * H : H + 10,
        r: 0.6 + Math.random() * 1.8,
        vy: 0.15 + Math.random() * 0.5,
        vx: (Math.random() - 0.5) * 0.25,
        a: 0.15 + Math.random() * 0.5,
        tw: Math.random() * Math.PI * 2
      };
    }
    function tick() {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < embers.length; i++) {
        var e = embers[i];
        e.y -= e.vy; e.x += e.vx; e.tw += 0.02;
        if (e.y < -10) embers[i] = spawn(false);
        var flick = e.a * (0.6 + 0.4 * Math.sin(e.tw));
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(240,184,64," + flick.toFixed(3) + ")";
        ctx.shadowColor = GOLD; ctx.shadowBlur = 8;
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    }
    var raf;
    resize(); tick();
    window.addEventListener("resize", function () { cancelAnimationFrame(raf); resize(); tick(); });
  }

  /* ---------- Footer year ---------- */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
