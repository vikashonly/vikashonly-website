/* ==========================================================================
   VIKASH KUMAR (vikashonly.com) — Interactive & Seasonal Engine (app.js)
   - Automatic 4-season palette & photo switching by month (no visitor toggle)
   - Mini-Session calculator (€0 / €80 for 8 / +€10 extra / €150 full gallery)
   - Mobile sticky WhatsApp button injection on every page
   - Contact & mini-session booking forms with exact confirmation message
   ========================================================================== */

const SEASON_OVERRIDE = null;
const IS_DE_PAGE = window.location.pathname.includes('/de/') || document.documentElement.lang === 'de';
const ASSET_PREFIX = window.location.pathname.includes('/de/') ? '../' : '';

const SEASON_CONFIG = {
  winter: {
    key: 'winter',
    heroBg: 'images/season-winter.jpg',
    storyImg: 'images/season-winter-story.jpg',
    en: {
      name: 'Winter',
      miniTitle: 'Winter Mini Sessions',
      storyAlt: 'Winter couple portrait along the Spree in Berlin',
      heroEyebrow: 'Winter in Berlin • Dec–Feb',
      heroBadge: 'Winter • Dec–Feb',
      announcementText: 'WINTER MINI SESSIONS IN BERLIN — €0 SESSION FEE, 8 PHOTOS €80 OR FULL GALLERY €150',
      miniAnnouncement: 'WINTER MINI SESSIONS • 20 MINUTES • €0 SESSION FEE',
      miniHeroEyebrow: 'Winter Mini Sessions • Berlin • 20 Minutes',
      miniHeroDesc: 'Crisp winter air, warm coats, and relaxed 20-minute outdoor sessions in Berlin. €0 session fee — you only pay for the photos you choose after viewing your gallery.',
      miniSeasonHighlight: 'Winter in Berlin brings clear air, warm coats, and soft afternoon light around the Spree and historic bridges — a clean, relaxed setting for couples, families, and portraits.',
      miniScheduleNote: 'Winter mini sessions run on selected weekend dates in January and February — send me your preferred weekend and I will confirm your 20-minute slot and location personally.',
      miniWardrobeTip: 'Simple winter palettes work well outdoors in Berlin: navy, cream, camel, charcoal, warm wool coats, scarves, and knit layers without loud logos.',
      miniSuccessEyebrow: 'Request Ready • Berlin Winter Mini Session'
    },
    de: {
      name: 'Winter',
      miniTitle: 'Winter-Mini-Sessions',
      storyAlt: 'Winterliches Paarporträt an der Spree in Berlin',
      heroEyebrow: 'Winter in Berlin • Dez–Feb',
      heroBadge: 'Winter • Dez–Feb',
      announcementText: 'WINTER-MINI-SESSIONS IN BERLIN — 0 € SHOOTING-GEBÜHR, 8 FOTOS 80 € ODER KOMPLETTE GALERIE 150 €',
      miniAnnouncement: 'WINTER-MINI-SESSIONS • 20 MINUTEN • 0 € SHOOTING-GEBÜHR',
      miniHeroEyebrow: 'Winter-Mini-Sessions • Berlin • 20 Minuten',
      miniHeroDesc: 'Klare Winterluft, warme Mäntel und entspannte 20-Minuten-Shootings in Berlin. 0 € Shooting-Gebühr — Sie zahlen nur für die Fotos, die Sie nach Ansicht Ihrer Galerie auswählen.',
      miniSeasonHighlight: 'Der Winter in Berlin bietet klare Luft, warme Mäntel und weiches Nachmittagslicht an der Spree und in Berliner Parks — entspannt für Paare, Familien und Porträts.',
      miniScheduleNote: 'Winter-Mini-Sessions finden an ausgewählten Wochenenden im Januar und Februar statt — senden Sie mir Ihr Wunschwochenende und ich bestätige Ihren 20-Minuten-Termin und den Ort persönlich.',
      miniWardrobeTip: 'Schlichte Winterfarben wirken draußen in Berlin besonders stimmig: Dunkelblau, Creme, Camel, Anthrazit, Wollmäntel, Schals und Strick ohne große Logos.',
      miniSuccessEyebrow: 'Anfrage bereit • Berliner Winter-Mini-Session'
    }
  },
  spring: {
    key: 'spring',
    heroBg: 'images/season-spring.jpg',
    storyImg: 'images/season-spring-story.jpg',
    en: {
      name: 'Spring',
      miniTitle: 'Spring Mini Sessions',
      storyAlt: 'Couple walking under spring cherry blossoms in a Berlin park',
      heroEyebrow: 'Spring in Berlin • Mar–May',
      heroBadge: 'Spring • Mar–May',
      announcementText: 'SPRING MINI SESSIONS IN BERLIN — €0 SESSION FEE, 8 PHOTOS €80 OR FULL GALLERY €150',
      miniAnnouncement: 'SPRING MINI SESSIONS • 20 MINUTES • €0 SESSION FEE',
      miniHeroEyebrow: 'Spring Mini Sessions • Berlin • 20 Minutes',
      miniHeroDesc: 'Cherry blossoms, fresh green parks, and gentle morning light across Berlin. €0 session fee — you only pay for the photos you choose after viewing your gallery.',
      miniSeasonHighlight: 'Spring blossom season in Berlin lasts only a few weeks — a fresh, bright backdrop for families, expectant parents, couples, and portraits.',
      miniScheduleNote: 'Spring mini sessions run on selected weekend dates from March to May — send me your preferred weekend and I will confirm your 20-minute slot and location personally.',
      miniWardrobeTip: 'Light, natural tones pair nicely with spring blossoms and green parks: cream, sage green, dusty rose, soft beige, light denim, and cotton or linen.',
      miniSuccessEyebrow: 'Request Ready • Berlin Spring Mini Session'
    },
    de: {
      name: 'Frühling',
      miniTitle: 'Frühlings-Mini-Sessions',
      storyAlt: 'Paar unter Berliner Kirschblüten im Frühling',
      heroEyebrow: 'Frühling in Berlin • Mär–Mai',
      heroBadge: 'Frühling • Mär–Mai',
      announcementText: 'FRÜHLINGS-MINI-SESSIONS IN BERLIN — 0 € SHOOTING-GEBÜHR, 8 FOTOS 80 € ODER KOMPLETTE GALERIE 150 €',
      miniAnnouncement: 'FRÜHLINGS-MINI-SESSIONS • 20 MINUTEN • 0 € SHOOTING-GEBÜHR',
      miniHeroEyebrow: 'Frühlings-Mini-Sessions • Berlin • 20 Minuten',
      miniHeroDesc: 'Kirschblüten, frisches Grün und weiches Morgenlicht in Berliner Parks. 0 € Shooting-Gebühr — Sie zahlen nur für die Fotos, die Sie auswählen.',
      miniSeasonHighlight: 'Die Berliner Kirschblüte dauert jedes Jahr nur wenige Wochen — hell und natürlich für Familien, werdende Eltern, Paare und Porträts.',
      miniScheduleNote: 'Frühlings-Mini-Sessions finden an ausgewählten Wochenenden von März bis Mai statt — senden Sie mir Ihr Wunschwochenende und ich bestätige Ihren 20-Minuten-Termin und den Ort persönlich.',
      miniWardrobeTip: 'Helle, freundliche Farben passen gut zu Blüten und Grün: Creme, Salbei, Altrosa, Beige, helles Denim und leichtes Leinen.',
      miniSuccessEyebrow: 'Anfrage bereit • Berliner Frühlings-Mini-Session'
    }
  },
  summer: {
    key: 'summer',
    heroBg: 'images/season-summer.jpg',
    storyImg: 'images/season-summer-story.jpg',
    en: {
      name: 'Summer',
      miniTitle: 'Summer Mini Sessions',
      storyAlt: 'Couple walking in warm golden hour light along a Berlin canal',
      heroEyebrow: 'Summer in Berlin • Jun–Aug',
      heroBadge: 'Summer • Jun–Aug',
      announcementText: 'SUMMER MINI SESSIONS IN BERLIN — €0 SESSION FEE, 8 PHOTOS €80 OR FULL GALLERY €150',
      miniAnnouncement: 'SUMMER MINI SESSIONS • 20 MINUTES • €0 SESSION FEE',
      miniHeroEyebrow: 'Summer Mini Sessions • Berlin • 20 Minutes',
      miniHeroDesc: 'Warm evening sunlight and relaxed 20-minute park sessions in Berlin. €0 session fee — you only pay for the photos you choose after viewing your gallery.',
      miniSeasonHighlight: 'Long Berlin summer evenings give warm, natural late-afternoon light — great for relaxed walks, kids playing outdoors, maternity portraits, and couples.',
      miniScheduleNote: 'Summer mini sessions run on selected weekend dates from June to August — send me your preferred weekend and I will confirm your 20-minute slot and location personally.',
      miniWardrobeTip: 'Light summer fabrics look natural in evening sun: white, sand, olive, terracotta, soft honey tones, and breathable linen or cotton.',
      miniSuccessEyebrow: 'Request Ready • Berlin Summer Mini Session'
    },
    de: {
      name: 'Sommer',
      miniTitle: 'Sommer-Mini-Sessions',
      storyAlt: 'Paar im warmen Abendlicht im Berliner Tiergarten',
      heroEyebrow: 'Sommer in Berlin • Jun–Aug',
      heroBadge: 'Sommer • Jun–Aug',
      announcementText: 'SOMMER-MINI-SESSIONS IN BERLIN — 0 € SHOOTING-GEBÜHR, 8 FOTOS 80 € ODER KOMPLETTE GALERIE 150 €',
      miniAnnouncement: 'SOMMER-MINI-SESSIONS • 20 MINUTEN • 0 € SHOOTING-GEBÜHR',
      miniHeroEyebrow: 'Sommer-Mini-Sessions • Berlin • 20 Minuten',
      miniHeroDesc: 'Warmes Abendlicht und entspannte 20-Minuten-Shootings in Berliner Parks. 0 € Shooting-Gebühr — Sie zahlen nur für ausgewählte Bilder.',
      miniSeasonHighlight: 'Lange Berliner Sommerabende bieten warmes Licht am späten Nachmittag — ideal für entspannte Spaziergänge, Kinder, Babybauch und Paare.',
      miniScheduleNote: 'Sommer-Mini-Sessions finden an ausgewählten Wochenenden von Juni bis August statt — senden Sie mir Ihr Wunschwochenende und ich bestätige Ihren 20-Minuten-Termin und den Ort persönlich.',
      miniWardrobeTip: 'Luftige Sommerstoffe wirken im Abendlicht besonders natürlich: Weiß, Sand, Oliv, Terrakotta, Honigtöne und Leinen oder Baumwolle.',
      miniSuccessEyebrow: 'Anfrage bereit • Berliner Sommer-Mini-Session'
    }
  },
  autumn: {
    key: 'autumn',
    heroBg: 'images/season-autumn.jpg',
    storyImg: 'images/season-autumn-story.jpg',
    en: {
      name: 'Autumn',
      miniTitle: 'Autumn Mini Sessions',
      storyAlt: 'Couple portrait among autumn leaves in a Berlin park',
      heroEyebrow: 'Autumn in Berlin • Sep–Nov',
      heroBadge: 'Autumn • Sep–Nov',
      announcementText: 'AUTUMN MINI SESSIONS IN BERLIN — €0 SESSION FEE, 8 PHOTOS €80 OR FULL GALLERY €150',
      miniAnnouncement: 'AUTUMN MINI SESSIONS • 20 MINUTES • €0 SESSION FEE',
      miniHeroEyebrow: 'Autumn Mini Sessions • Berlin • 20 Minutes',
      miniHeroDesc: 'Amber and rust leaves across Berlin’s parks in relaxed 20-minute sessions. €0 session fee — you only pay for the photos you choose after viewing your gallery.',
      miniSeasonHighlight: 'Autumn turns Berlin’s parks into warm amber and rust tones — a rich, natural backdrop for families, couples, expectant parents, and portraits.',
      miniScheduleNote: 'Autumn mini sessions run on selected weekend dates from September to November — send me your preferred weekend and I will confirm your 20-minute slot and location personally.',
      miniWardrobeTip: 'Warm earth tones complement autumn leaves cleanly: cream, camel, rust, amber, warm brown, olive green, and knitwear or coats.',
      miniSuccessEyebrow: 'Request Ready • Berlin Autumn Mini Session'
    },
    de: {
      name: 'Herbst',
      miniTitle: 'Herbst-Mini-Sessions',
      storyAlt: 'Paarfoto im Herbstlaub in einem Berliner Park',
      heroEyebrow: 'Herbst in Berlin • Sep–Nov',
      heroBadge: 'Herbst • Sep–Nov',
      announcementText: 'HERBST-MINI-SESSIONS IN BERLIN — 0 € SHOOTING-GEBÜHR, 8 FOTOS 80 € ODER KOMPLETTE GALERIE 150 €',
      miniAnnouncement: 'HERBST-MINI-SESSIONS • 20 MINUTEN • 0 € SHOOTING-GEBÜHR',
      miniHeroEyebrow: 'Herbst-Mini-Sessions • Berlin • 20 Minuten',
      miniHeroDesc: 'Bernstein- und rostrotes Laub in Berliner Parks bei entspannten 20-Minuten-Shootings. 0 € Shooting-Gebühr — Sie zahlen nur für ausgewählte Bilder.',
      miniSeasonHighlight: 'Im Herbst leuchten Berlins Parks in warmen Bernstein- und Rosttönen — eine wunderbare Kulisse für Familien, Paare, Babybauch und Porträts.',
      miniScheduleNote: 'Herbst-Mini-Sessions finden an ausgewählten Wochenenden von September bis November statt — senden Sie mir Ihr Wunschwochenende und ich bestätige Ihren 20-Minuten-Termin und den Ort persönlich.',
      miniWardrobeTip: 'Warme Erdtöne harmonieren toll mit Herbstlaub: Creme, Camel, Rostrot, Braun, Olivgrün und Strick oder Wollmäntel.',
      miniSuccessEyebrow: 'Anfrage bereit • Berliner Herbst-Mini-Session'
    }
  }
};

function getAutoSeason() {
  const month = new Date().getMonth();
  if (month === 11 || month === 0 || month === 1) return 'winter';
  if (month >= 2 && month <= 4) return 'spring';
  if (month >= 5 && month <= 7) return 'summer';
  return 'autumn';
}

function resolveSeasonKey() {
  const valid = ['winter', 'spring', 'summer', 'autumn'];
  if (SEASON_OVERRIDE && valid.includes(SEASON_OVERRIDE)) {
    return SEASON_OVERRIDE;
  }
  return getAutoSeason();
}

function getSeasonLocale(seasonKey) {
  const base = SEASON_CONFIG[seasonKey] || SEASON_CONFIG.winter;
  const lang = IS_DE_PAGE ? 'de' : 'en';
  return { ...base, ...(base[lang] || base.en) };
}

const activeSeasonKey = resolveSeasonKey();

function applySeasonTheme(seasonKey) {
  const cfg = getSeasonLocale(seasonKey);
  document.documentElement.setAttribute('data-season', cfg.key);

  document.querySelectorAll('[data-season-field]').forEach((el) => {
    const field = el.dataset.seasonField;
    if (field === 'miniTitleUpper' && cfg.miniTitle) {
      el.textContent = cfg.miniTitle.toUpperCase();
    } else if (cfg[field]) {
      el.textContent = cfg[field];
    }
  });

  document.querySelectorAll('[data-season-bg]').forEach((el) => {
    const kind = el.dataset.seasonBg;
    if (kind === 'hero' && cfg.heroBg) {
      el.style.backgroundImage = `url('${ASSET_PREFIX}${cfg.heroBg}')`;
    } else if (kind === 'story' && cfg.storyImg) {
      el.style.backgroundImage = `url('${ASSET_PREFIX}${cfg.storyImg}')`;
    }
  });

  document.querySelectorAll('[data-season-img]').forEach((img) => {
    const kind = img.dataset.seasonImg;
    if (kind === 'story' && cfg.storyImg) {
      img.src = `${ASSET_PREFIX}${cfg.storyImg}`;
      if (cfg.storyAlt) img.alt = cfg.storyAlt;
    } else if (kind === 'hero' && cfg.heroBg) {
      img.src = `${ASSET_PREFIX}${cfg.heroBg}`;
      if (cfg.storyAlt) img.alt = cfg.storyAlt;
    }
  });
}

document.documentElement.setAttribute('data-season', activeSeasonKey);

document.addEventListener('DOMContentLoaded', () => {
  applySeasonTheme(activeSeasonKey);

  // Sticky WhatsApp button on mobile on every page
  if (!document.querySelector('.mobile-whatsapp-sticky')) {
    const waSticky = document.createElement('a');
    waSticky.className = 'mobile-whatsapp-sticky';
    waSticky.href = 'https://wa.me/4915208245317';
    waSticky.target = '_blank';
    waSticky.rel = 'noopener';
    waSticky.setAttribute('aria-label', IS_DE_PAGE ? 'WhatsApp Nachricht an Vikash' : 'Message Vikash on WhatsApp');
    waSticky.textContent = 'WhatsApp';
    document.body.appendChild(waSticky);
  }

  /* ------------------------------------------------------------------------
     1. MOBILE NAVIGATION DRAWER
     ------------------------------------------------------------------------ */
  const menuBtn = document.querySelector('.mobile-menu-toggle');
  const mainNav = document.querySelector('.main-nav');
  if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuBtn.textContent = isOpen
        ? (IS_DE_PAGE ? 'Menü schließen' : 'Close Menu')
        : (IS_DE_PAGE ? 'Menü öffnen' : 'Open Menu');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  /* ------------------------------------------------------------------------
     2. ACCORDION FAQS
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.faq-item').forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      const parentList = item.closest('.faq-list');
      if (parentList) {
        parentList.querySelectorAll('.faq-item.open').forEach((openItem) => {
          if (openItem !== item) openItem.classList.remove('open');
        });
      }
      item.classList.toggle('open', !isOpen);
    });
  });

  /* ------------------------------------------------------------------------
     3. MINI-SESSION INTERACTIVE GALLERY PRICING CALCULATOR
        Exact Pricing:
        - 0 photos liked: €0
        - 8 photos (starter selection): €80
        - Each extra photo: +€10
        - Full gallery (20+ edited photos): €150 cap
     ------------------------------------------------------------------------ */
  const photoSlider = document.getElementById('miniPhotoSlider');
  const photoCountLabel = document.getElementById('miniPhotoCount');
  const calcPriceLabel = document.getElementById('miniCalcPrice');
  const calcNoteLabel = document.getElementById('miniCalcNote');

  function updateMiniCalculator(val) {
    const count = parseInt(val, 10);
    if (!photoCountLabel || !calcPriceLabel || !calcNoteLabel) return;

    if (count === 0) {
      photoCountLabel.textContent = IS_DE_PAGE
        ? '0 Fotos gewählt (Galerie gefällt nicht?)'
        : '0 Photos Selected (Not happy with the gallery?)';
      calcPriceLabel.textContent = IS_DE_PAGE ? '0 €' : '€0';
      calcNoteLabel.textContent = IS_DE_PAGE
        ? 'Kein Risiko: Sie behalten die Vorschaubilder und zahlen nichts.'
        : 'You keep the preview images and pay nothing.';
    } else if (count <= 8) {
      photoCountLabel.textContent = IS_DE_PAGE
        ? '8 bearbeitete Fotos in hoher Auflösung (Basis-Auswahl)'
        : '8 Edited High-Res Photos (Starter Selection)';
      calcPriceLabel.textContent = IS_DE_PAGE ? '80 €' : '€80';
      calcNoteLabel.textContent = IS_DE_PAGE
        ? 'Enthält 8 hochauflösende JPG-Dateien ohne Wasserzeichen.'
        : 'Includes 8 high-resolution, watermark-free JPG files.';
    } else if (count < 15) {
      const extra = count - 8;
      const total = 80 + extra * 10;
      photoCountLabel.textContent = IS_DE_PAGE
        ? `${count} bearbeitete Fotos (8 Basis + ${extra} extra)`
        : `${count} Edited High-Res Photos (8 base + ${extra} extra)`;
      calcPriceLabel.textContent = IS_DE_PAGE ? `${total} €` : `€${total}`;
      calcNoteLabel.textContent = IS_DE_PAGE
        ? `80 € Basis (8 Fotos) + ${extra} × 10 € pro weiteres Foto.`
        : `€80 base (8 photos) + ${extra} × €10 per extra photo.`;
    } else {
      photoCountLabel.textContent = IS_DE_PAGE
        ? 'Komplette Galerie (20+ bearbeitete Fotos)'
        : 'Full Gallery (20+ Edited High-Res Photos)';
      calcPriceLabel.textContent = IS_DE_PAGE ? '150 €' : '€150';
      calcNoteLabel.textContent = IS_DE_PAGE
        ? 'Maximal 150 € für die gesamte Galerie — keine versteckten Kosten.'
        : 'Capped at €150 all-in for the entire gallery, no hidden costs.';
    }
  }

  if (photoSlider) {
    photoSlider.addEventListener('input', (e) => updateMiniCalculator(e.target.value));
    updateMiniCalculator(photoSlider.value);
  }

  /* ------------------------------------------------------------------------
     4. MINI-SESSION REQUEST FORM (Preferred Weekend Free Text — No Fixed Slots)
     ------------------------------------------------------------------------ */
  const miniBookingForm = document.getElementById('miniSessionBookingForm');
  const miniBookingSuccess = document.getElementById('miniBookingSuccess');

  if (miniBookingForm) {
    miniBookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const activeSeason = getSeasonLocale(activeSeasonKey);
      const name = document.getElementById('miniClientName')?.value || '';
      const contact = document.getElementById('miniClientContact')?.value || '';
      const sessionType = document.getElementById('miniClientType')?.value || '';
      const preferredDate = document.getElementById('miniPreferredDate')?.value || '';
      const timePref = document.getElementById('miniTimePref')?.value || '';
      const consent = document.getElementById('miniPortfolioConsent')?.checked ? 'Yes' : 'No';

      const summaryText = document.getElementById('miniConfirmedDetails');
      if (summaryText) {
        summaryText.innerHTML = IS_DE_PAGE
          ? `<strong>Name:</strong> ${name} (${sessionType})<br><strong>Angebot:</strong> ${activeSeason.miniTitle} (20 Min.)<br><strong>Wunschwochenende / Datum:</strong> ${preferredDate} (${timePref})<br><strong>Kontakt:</strong> ${contact}<br><strong>Shooting-Gebühr:</strong> 0 € (8 Fotos 80 €, jedes weitere 10 €, komplette Galerie 150 €)`
          : `<strong>Name:</strong> ${name} (${sessionType})<br><strong>Session:</strong> ${activeSeason.miniTitle} (20 mins)<br><strong>Preferred Weekend / Date:</strong> ${preferredDate} (${timePref})<br><strong>Contact:</strong> ${contact}<br><strong>Session Fee:</strong> €0 (8 photos €80, extra €10 each, full gallery €150)`;
      }

      const mailtoBtn = document.getElementById('miniConfirmEmailBtn');
      if (mailtoBtn) {
        const consentLabel = IS_DE_PAGE ? (consent === 'Yes' ? 'Ja' : 'Nein') : consent;
        const subject = encodeURIComponent(`${activeSeason.miniTitle}: ${name} — ${preferredDate}`);
        const body = encodeURIComponent(
          IS_DE_PAGE
            ? `Hallo Vikash,\n\nAngebot: ${activeSeason.miniTitle}\nName: ${name}\nKontakt: ${contact}\nWer ist dabei: ${sessionType}\nWunschwochenende / Datum: ${preferredDate}\nBevorzugte Tageszeit: ${timePref}\nRückfrage zu Portfolio-Freigabe nach Lieferung OK: ${consentLabel}\n`
            : `Hi Vikash,\n\nSession: ${activeSeason.miniTitle}\nName: ${name}\nContact: ${contact}\nWho: ${sessionType}\nPreferred Weekend / Date: ${preferredDate}\nPreferred Time of Day: ${timePref}\nMay ask about portfolio sharing after delivery: ${consentLabel}\n`
        );
        mailtoBtn.href = `mailto:vikash.105037@gmail.com?subject=${subject}&body=${body}`;
      }

      const waBtn = document.getElementById('miniConfirmWaBtn');
      if (waBtn) {
        const waText = encodeURIComponent(
          IS_DE_PAGE
            ? `Hallo Vikash! Anfrage für ${activeSeason.miniTitle} — Wunschwochenende/Datum: ${preferredDate} (${timePref}), ${sessionType}. Name: ${name}, Kontakt: ${contact}.`
            : `Hi Vikash! ${activeSeason.miniTitle} — Preferred weekend/date: ${preferredDate} (${timePref}), ${sessionType}. Name: ${name}, Contact: ${contact}.`
        );
        waBtn.href = `https://wa.me/4915208245317?text=${waText}`;
      }

      miniBookingForm.style.display = 'none';
      if (miniBookingSuccess) miniBookingSuccess.style.display = 'block';
    });
  }

  /* ------------------------------------------------------------------------
     5. CONTACT / INQUIRY FORM (#shortContactForm & #mainInquiryForm)
        Exact post-submit confirmation: "Thank you — I reply personally within 24 hours."
     ------------------------------------------------------------------------ */
  function bindContactForm(formId, successId, fields) {
    const form = document.getElementById(formId);
    const successBox = document.getElementById(successId);
    if (!form) return;

    const svcSelect = document.getElementById(fields.service);
    if (svcSelect) {
      const svcParam = new URLSearchParams(window.location.search).get('service');
      if (svcParam) {
        Array.from(svcSelect.options).forEach((opt) => {
          if (opt.value.toLowerCase().includes(svcParam.toLowerCase())) {
            svcSelect.value = opt.value;
          }
        });
      }
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById(fields.name)?.value || '';
      const contact = document.getElementById(fields.contact)?.value || '';
      const service = document.getElementById(fields.service)?.value || '';
      const date = document.getElementById(fields.date)?.value || '';
      const location = document.getElementById(fields.location)?.value || '';
      const msg = document.getElementById(fields.message)?.value || '';
      const consent = document.getElementById(fields.consent)?.checked ? 'Yes' : 'No';

      const emailLink = document.getElementById(fields.emailBtn);
      if (emailLink) {
        const consentLabel = IS_DE_PAGE ? (consent === 'Yes' ? 'Ja' : 'Nein') : consent;
        const subject = encodeURIComponent(
          IS_DE_PAGE
            ? `vikashonly.com Anfrage (${service}): ${name}`
            : `vikashonly.com Inquiry (${service}): ${name}`
        );
        const body = encodeURIComponent(
          IS_DE_PAGE
            ? `Hallo Vikash,\n\nName: ${name}\nE-Mail / WhatsApp: ${contact}\nAngebot: ${service}\nWunschdatum: ${date}\nOrt / Idee: ${location}\nRückfrage zu Portfolio-Freigabe nach Lieferung OK: ${consentLabel}\n\nNachricht:\n${msg}\n`
            : `Hi Vikash,\n\nName: ${name}\nEmail / WhatsApp: ${contact}\nService: ${service}\nPreferred Date: ${date}\nLocation / Idea: ${location}\nMay ask about portfolio sharing after delivery: ${consentLabel}\n\nMessage:\n${msg}\n`
        );
        emailLink.href = `mailto:vikash.105037@gmail.com?subject=${subject}&body=${body}`;
      }

      const waLink = document.getElementById(fields.waBtn);
      if (waLink) {
        const consentLabel = IS_DE_PAGE ? (consent === 'Yes' ? 'Ja' : 'Nein') : consent;
        const waText = encodeURIComponent(
          IS_DE_PAGE
            ? `Hallo Vikash! Anfrage über vikashonly.com:\n• Name: ${name}\n• Kontakt: ${contact}\n• Angebot: ${service}\n• Wunschdatum: ${date}\n• Ort/Idee: ${location}\n• Portfolio-Rückfrage OK: ${consentLabel}\n• Nachricht: ${msg}`
            : `Hi Vikash! Inquiry from vikashonly.com:\n• Name: ${name}\n• Contact: ${contact}\n• Service: ${service}\n• Date: ${date}\n• Location/Idea: ${location}\n• Portfolio ask OK: ${consentLabel}\n• Message: ${msg}`
        );
        waLink.href = `https://wa.me/4915208245317?text=${waText}`;
      }

      form.style.display = 'none';
      if (successBox) successBox.style.display = 'block';
    });
  }

  bindContactForm('shortContactForm', 'shortContactSuccess', {
    name: 'shortContactName',
    contact: 'shortContactInfo',
    service: 'shortContactService',
    date: 'shortContactDate',
    location: 'shortContactLocation',
    message: 'shortContactMessage',
    consent: 'shortContactConsent',
    emailBtn: 'shortContactEmailLink',
    waBtn: 'shortContactWaLink'
  });

  bindContactForm('mainInquiryForm', 'inquirySuccessBox', {
    name: 'inqNames',
    contact: 'inqContact',
    service: 'inqType',
    date: 'inqDate',
    location: 'inqLocation',
    message: 'inqPlan',
    consent: 'inqConsent',
    emailBtn: 'inqMailtoLink',
    waBtn: 'inqWhatsappLink'
  });

  /* ------------------------------------------------------------------------
     6. PORTFOLIO & BLOG CATEGORY FILTERING
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-filter-group]').forEach((bar) => {
    const groupName = bar.dataset.filterGroup;
    const buttons = bar.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll(`[data-filter-item="${groupName}"]`);

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const category = btn.dataset.category;
        items.forEach((item) => {
          const itemCats = (item.dataset.categories || '').split(',');
          item.style.display = (category === 'all' || itemCats.includes(category)) ? '' : 'none';
        });
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. LIGHTBOX & BLOG MODAL
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('globalLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('[data-lightbox-src]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = el.dataset.lightboxSrc;
      if (lightboxCaption) {
        lightboxCaption.textContent = el.dataset.lightboxCaption || 'Vikash Kumar — Photographer & Filmmaker in Berlin';
      }
      lightbox.classList.add('active');
    });
  });

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener('click', () => lightbox.classList.remove('active'));
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.classList.remove('active');
    });
  }

  const blogModal = document.getElementById('blogReaderModal');
  const blogModalTitle = document.getElementById('blogModalTitle');
  const blogModalMeta = document.getElementById('blogModalMeta');
  const blogModalBody = document.getElementById('blogModalBody');
  const blogModalClose = document.getElementById('blogModalClose');

  document.querySelectorAll('[data-blog-title]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (!blogModal) return;
      blogModalTitle.textContent = btn.dataset.blogTitle;
      blogModalMeta.textContent = btn.dataset.blogCategory || 'Berlin Guide';
      blogModalBody.innerHTML = btn.dataset.blogContent || '';
      blogModal.classList.add('active');
    });
  });

  if (blogModalClose && blogModal) {
    blogModalClose.addEventListener('click', () => blogModal.classList.remove('active'));
    blogModal.addEventListener('click', (e) => {
      if (e.target === blogModal) blogModal.classList.remove('active');
    });
  }
});
