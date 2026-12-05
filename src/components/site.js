import { faqs, gallery, moments, photos, rooms } from "../data/hotel.js";

const image = (src, alt, className = "", eager = false) =>
  `<img class="${className}" src="${src}" alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;

const languageControl = className => `
  <label class="language-control ${className || ""}">
    <span class="sr-only">Choose language</span>
    <svg class="globe-icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"></path></svg>
    <span class="selected-language" data-selected-language>EN</span>
    <select data-language-select aria-label="Choose language" data-i18n-aria-key="language.label">
      <option value="en">English</option><option value="fr">Français</option><option value="ar">العربية</option>
    </select>
  </label>`;

const arrow = '<span aria-hidden="true">↗</span>';

export function renderSite() {
  return `
    <header class="site-header" id="top">
      <a class="brand" href="#top" aria-label="SOLÉRA home" data-i18n-aria-key="nav.home"><span class="brand-mark">S</span><span class="brand-name">SOLÉRA</span></a>
      <nav class="desktop-nav" aria-label="Main navigation" data-i18n-aria-key="nav.mainNavigation">
        <a href="#story">Our story</a><a href="#stay">Stay</a><a href="#experiences">Experiences</a><a href="#dining">Dining</a><a href="#location">Find us</a>
      </nav>
      <a class="header-book" href="#booking">Reserve your stay <span aria-hidden="true">↗</span></a>
      ${languageControl("header-language")}
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open navigation menu" data-i18n-aria-key="nav.open"><span></span><span></span></button>
    </header>
    <div class="menu-overlay" id="mobile-menu" aria-hidden="true">
      <div class="menu-overlay-top"><a class="brand brand-light" href="#top" aria-label="SOLÉRA home" data-i18n-aria-key="nav.home"><span class="brand-mark">S</span><span class="brand-name">SOLÉRA</span></a>${languageControl("overlay-language")}<button class="menu-close" type="button" aria-label="Close navigation menu" data-i18n-aria-key="nav.close">Close <span>×</span></button></div>
      <nav class="overlay-links" aria-label="Mobile navigation" data-i18n-aria-key="nav.mobileNavigation">
        <a href="#story"><span>01</span>Our story</a><a href="#stay"><span>02</span>Stay</a><a href="#experiences"><span>03</span>Experiences</a><a href="#dining"><span>04</span>Dining</a><a href="#location"><span>05</span>Find us</a>
      </nav>
      <a class="text-link menu-book" href="#booking">Reserve your stay ${arrow}</a>
      <span class="menu-note">Where the city meets the sea.</span>
    </div>

    <main>
      <section class="hero" aria-labelledby="hero-title">
        ${image(photos.hero, "A tranquil luxury coastal hotel framed by palms at dusk", "hero-image", true)}
        <div class="hero-shade"></div>
        <div class="hero-content">
          <p class="eyebrow hero-eyebrow"><span></span> A different kind of escape</p>
          <h1 id="hero-title">Where the city<br><em>meets the sea.</em></h1>
          <p class="hero-copy">A quieter rhythm on the edge of everything.<br>Welcome to SOLÉRA.</p>
          <div class="hero-actions"><a class="button button-light" href="#story">Discover SOLÉRA <span>↓</span></a><a class="hero-book-link" href="#booking">Plan your stay ${arrow}</a></div>
        </div>
        <div class="hero-bottom"><span data-i18n="hero.concept">A FICTIONAL HOTEL CONCEPT</span><span class="scroll-cue"><i></i> Scroll to explore</span><span>EST. ON THE MEDITERRANEAN</span></div>
      </section>

      <section class="intro section-pad" id="story">
        <div class="intro-heading reveal"><p class="eyebrow">A meeting of two worlds</p><h2>For those who find<br>beauty in <em>the in-between.</em></h2></div>
        <div class="intro-layout">
          <div class="intro-photo reveal">
            ${image(photos.story, "Softly lit, artful interiors with natural materials")}
            <span class="photo-caption">A sense of place, in every detail</span>
          </div>
          <div class="intro-copy reveal">
            <span class="roman">I</span>
            <p class="large-copy">Somewhere between the last street and the first wave, there is a place to simply be.</p>
            <p>Set where the old quarter gives way to the coast, SOLÉRA brings the ease of the seaside into the pulse of the city. Thoughtful spaces, local flavours and a warmth that feels like your own.</p>
            <a class="text-link" href="#location">Our little corner of the world ${arrow}</a>
          </div>
        </div>
        <div class="intro-signoff">SOLÉRA <span>—</span> A slower way to see the world</div>
      </section>

      <section class="stay section-pad" id="stay">
        <div class="section-heading reveal"><div><p class="eyebrow">Rooms & suites</p><h2>Stay a little <em>longer.</em></h2></div><p>Spaces made for exhaling.<br>Each with its own point of view.</p></div>
        <div class="room-explorer reveal" id="room-explorer">
          <div class="room-image-wrap"><div class="room-image" id="room-image">${image(rooms[0].image, "Deluxe room with warm, natural textures")}</div><div class="room-photo-controls"><button type="button" data-room-photo="previous" aria-label="Previous room photograph" data-i18n-aria-key="room.photo.previous">←</button><span id="room-photo-count">01 / 03</span><button type="button" data-room-photo="next" aria-label="Next room photograph" data-i18n-aria-key="room.photo.next">→</button></div><span class="room-image-index"><span id="room-current">01</span> <span id="room-total">/ 06</span></span><span class="room-availability" data-i18n="room.photoCaption">Illustrative room photography</span></div>
          <div class="room-info">
            <p class="eyebrow" id="room-eyebrow">${rooms[0].eyebrow}</p>
            <h3 id="room-name">${rooms[0].name}</h3>
            <p class="room-description" id="room-description">${rooms[0].description}</p>
            <div class="room-details"><span id="room-size">${rooms[0].size}</span><span id="room-bed">${rooms[0].bed}</span><span id="room-view">${rooms[0].view}</span><span id="room-capacity"></span></div>
            <p class="room-amenities" id="room-amenities"></p>
            <div class="room-bottom"><p><span data-i18n="room.sampleRate">Demonstration price</span> <strong id="room-price">€420</strong> <span data-i18n="room.perNight">/ night</span></p><div class="room-actions"><button class="room-explore text-link" type="button" data-room-explore>Explore this room ${arrow}</button><button class="room-compare text-link" type="button" data-open-comparison>Compare rooms</button></div></div>
            <div class="room-tabs" role="tablist" aria-label="Choose a room" data-i18n-aria-key="room.choose">
              ${rooms.map((room, i) => `<button class="room-tab${i === 0 ? " active" : ""}" type="button" role="tab" aria-selected="${i === 0}" data-room="${room.id}"><span class="room-tab-number">0${i + 1}</span>${room.name}</button>`).join("")}
            </div>
          </div>
        </div>
      </section>

      <section class="facilities section-pad" id="experiences">
        <div class="section-heading light-heading reveal"><div><p class="eyebrow">More than a place to stay</p><h2>A world, <em>within reach.</em></h2></div><p>Follow your mood. We’ll take care<br>of everything else.</p></div>
        <div class="facility-grid">
          <button class="facility-card facility-large reveal" type="button" data-facility-open="pool">${image(photos.pool, "Infinity pool opening onto the sea")}<div class="facility-caption"><span>01 — The water</span><h3>Infinity Pool</h3></div></button>
          <button class="facility-card reveal" type="button" data-facility-open="spa">${image(photos.spa, "Calm spa space with warm natural light")}<div class="facility-caption"><span>02 — The pause</span><h3>SOLÉRA Spa</h3></div></button>
          <button class="facility-card reveal" type="button" data-facility-open="lounges">${image(photos.rooftop, "An intimate rooftop lounge at twilight")}<div class="facility-caption"><span>03 — The view</span><h3>Rooftop</h3></div></button>
          <button class="facility-card reveal" type="button" data-facility-open="beach">${image(photos.beach, "Clear water and a quiet stretch of beach")}<div class="facility-caption"><span>04 — The coast</span><h3>Beach access</h3></div></button>
          <button class="facility-card facility-wide reveal" type="button" data-facility-open="fitness">${image(photos.fitness, "Sunlit fitness studio with modern equipment")}<div class="facility-caption"><span>05 — The energy</span><h3>Movement Studio</h3></div></button>
        </div>
        <div class="facility-foot"><span>Made for every version of your day</span><a class="text-link text-link-light" href="#moments">Explore a day at SOLÉRA ${arrow}</a></div>
      </section>

      <section class="moments section-pad" id="moments">
        <div class="section-heading reveal"><div><p class="eyebrow">24 hours inside SOLÉRA</p><h2>Find your <em>moment.</em></h2></div><p>There is no wrong way to spend<br>a day by the sea.</p></div>
        <div class="moment-panel reveal" data-tone="morning">
          <div class="moment-image" id="moment-image">${image(moments[0].image, "Morning light over the coast")}<span class="moment-image-note" data-i18n="moment.imageDisclaimer">Illustrative lighting from one exterior photo; not separate time-of-day captures.</span></div>
          <div class="moment-content"><p class="eyebrow" id="moment-time">${moments[0].time}</p><h3 id="moment-title">${moments[0].title}</h3><p id="moment-text">${moments[0].text}</p><div class="moment-activity"><span class="activity-icon">✳</span><span>YOUR MOMENT<br><strong id="moment-activity">${moments[0].activity}</strong></span></div></div>
        </div>
        <div class="time-selector" role="tablist" aria-label="Choose a time of day" data-i18n-aria-key="moments.choose">
          ${moments.map((moment, i) => `<button class="time-option${i === 0 ? " active" : ""}" type="button" role="tab" aria-selected="${i === 0}" data-moment="${moment.id}"><span class="time-dot"></span><span>${moment.name}</span><small>${moment.time.split(" — ")[0]}</small></button>`).join("")}
        </div>
        <button class="time-auto" id="time-auto" type="button" aria-pressed="true"><span>◷</span> <span data-i18n="time.auto">Use local time</span></button>
      </section>

      <section class="hotel-3d section-pad" id="hotel-3d">
        <div class="section-heading reveal">
          <div><p class="eyebrow" data-i18n="scene.kicker">Explore the property</p><h2 data-i18n="scene.title">A different <em data-i18n="scene.titleEm">point of view.</em></h2></div>
          <p data-i18n="scene.support">Explore photographic views of the<br>fictional SOLÉRA concept hotel.</p>
        </div>
        <div class="scene-shell reveal">
          <div id="hotel-canvas" class="panorama-canvas" role="img" tabindex="0" aria-label="Interactive photographic view of the fictional SOLÉRA hotel" data-i18n-aria-key="scene.canvas"></div>
          <div class="scene-loading" id="scene-loading"><span></span><small data-i18n="scene.loading">Preparing photographic view</small></div>
          <div class="scene-fallback" id="scene-fallback">${image(photos.hero, "Architectural view of SOLÉRA")}</div>
          <div class="scene-location" id="scene-location" aria-live="polite"><span data-i18n="scene.location">Hotel exterior</span></div>
          <button class="scene-back" id="scene-back" type="button" hidden><span aria-hidden="true">←</span> <span data-i18n="scene.back">Back to hotel exterior</span></button>
          <div class="scene-exploration-note" data-i18n="scene.photoNote">Interactive photo pan · illustrative images · not a true 360° panorama or 3D model</div>
          <a class="scene-map-link" id="scene-map-link" href="#location" data-i18n="scene.map">Hotel map</a>
          <div class="scene-controls" aria-label="Hotel facility points" data-i18n-aria-key="scene.controls">
            ${[
              ["building","scene.point.building","Hotel exterior"],["reception","scene.point.reception","Reception"],["pool","scene.point.pool","Pool"],["rooms","scene.point.rooms","Guest rooms"],
              ["dining","scene.point.dining","Restaurant"],["spa","scene.point.spa","Spa"],["lounges","scene.point.lounges","Lounges"],["corridor","scene.point.corridor","Guest corridor"],
              ["fitness","scene.point.fitness","Movement studio"],["beach","scene.point.beach","Beach access"]
            ].map(([id,key,label]) => `<button type="button" data-scene-point="${id}" data-i18n="${key}">${label}</button>`).join("")}
          </div>
          <div class="scene-detail" id="scene-detail" aria-live="polite">
            <span data-i18n="scene.detailKicker">Explore SOLÉRA</span>
            <strong data-i18n="scene.detailTitle">Hotel exterior</strong>
            <p data-i18n="scene.detailText">A photographic impression of the fictional SOLÉRA hotel concept.</p>
          </div>
        </div>
      </section>

      <section class="dining" id="dining">
        <div class="dining-image reveal">${image(photos.dining, "Beautifully presented seasonal dinner at the restaurant")}<span class="image-stamp" data-i18n-html="dining.stamp">A taste<br>of here</span></div>
        <div class="dining-copy reveal"><p class="eyebrow">At the table</p><h2>Rooted here.<br><em>Made to linger.</em></h2><p>At Maré, the coastline sets the menu. Just-landed seafood, sun-ripened produce and the generous pleasures of the Mediterranean, served with a view that asks you to stay.</p><div class="dining-meta"><span>MARÉ — MEDITERRANEAN TABLE</span><span>BREAKFAST · LUNCH · DINNER</span></div><a class="button button-dark" href="#booking">Discover Maré ${arrow}</a></div>
      </section>

      <section class="experiences section-pad">
        <div class="section-heading reveal"><div><p class="eyebrow">Go a little further</p><h2>Stories to <em>take with you.</em></h2></div><p>Thoughtful encounters, close to home<br>and a world away.</p></div>
        <div class="experience-grid">
          <a class="experience-card experience-one reveal" href="#location">${image(photos.coast, "A coastal path beside turquoise Mediterranean water")}<span class="experience-number">01</span><div><span>Out on the water</span><h3>Coastal days</h3><b aria-hidden="true">↗</b></div></a>
          <a class="experience-card experience-two reveal" href="#location">${image(photos.city, "Historic city rooftops in the late afternoon")}<span class="experience-number">02</span><div><span>Just around the corner</span><h3>City, your way</h3><b aria-hidden="true">↗</b></div></a>
          <a class="experience-card experience-three reveal" href="#moments">${image(photos.sunset, "Sun setting over a calm blue sea")}<span class="experience-number">03</span><div><span>As the light softens</span><h3>Roof & ritual</h3><b aria-hidden="true">↗</b></div></a>
        </div>
      </section>

      <section class="gallery-section section-pad">
        <div class="section-heading reveal"><div><p class="eyebrow">A few impressions</p><h2>The feeling of <em>being here.</em></h2></div><p>Little moments, lasting a little longer.</p></div>
        <div class="gallery-grid">
          ${gallery.map((item, i) => `<button class="gallery-item gallery-item-${i + 1} reveal" type="button" data-gallery="${i}" aria-label="Open image: ${item.label}">${image(item.image, item.alt)}<span>${item.label} <b aria-hidden="true">↗</b></span></button>`).join("")}
        </div>
      </section>

      <section class="quote-section">
        <div class="quote-mark">“</div><p class="eyebrow">Notes from the coast <span class="demo-label">— DEMONSTRATION CONTENT</span></p>
        <div class="quote-track" id="quote-track" aria-live="polite"></div>
        <div class="quote-controls"><span id="quote-count">01 / 03</span><div><button type="button" class="quote-arrow" id="quote-prev" aria-label="Previous testimonial" data-i18n-aria-key="testimonials.previous">←</button><button type="button" class="quote-arrow" id="quote-next" aria-label="Next testimonial" data-i18n-aria-key="testimonials.next">→</button></div></div>
      </section>

      <section class="location section-pad" id="location">
        <div class="location-copy reveal"><p class="eyebrow">Find your way here</p><h2 data-i18n="location.conceptTitle">An imagined destination.</h2><p data-i18n="location.body">SOLÉRA is a fictional hotel concept. No physical property or guest services are currently available.</p><div class="address"><span data-i18n="location.addressLabel">LOCATION</span><p data-i18n="location.placeholder">A real-world address has not been configured.</p></div><a class="text-link" href="#booking">Explore the experience ${arrow}</a></div>
        <div class="hotel-map reveal" aria-label="Interactive hotel floor map">
          <div class="map-plan">
            <button type="button" class="map-node reception" data-facility-open="reception"><span>01</span><b data-i18n="facility.reception">Reception</b></button>
            <button type="button" class="map-node restaurant" data-facility-open="dining"><span>02</span><b data-i18n="facility.restaurant">Restaurant</b></button>
            <button type="button" class="map-node pool" data-facility-open="pool"><span>03</span><b data-i18n="facility.pool">Pool</b></button>
            <button type="button" class="map-node spa" data-facility-open="spa"><span>04</span><b data-i18n="facility.spa">Spa</b></button>
            <button type="button" class="map-node lounges" data-facility-open="lounges"><span>05</span><b data-i18n="facility.lounges">Lounges</b></button>
            <button type="button" class="map-node rooms" data-facility-open="rooms"><span>06</span><b data-i18n="scene.point.rooms">Guest rooms</b></button>
            <button type="button" class="map-node corridor" data-facility-open="corridor"><span>07</span><b data-i18n="facility.corridor">Corridor</b></button>
            <button type="button" class="map-node fitness" data-facility-open="fitness"><span>08</span><b data-i18n="scene.point.fitness">Studio</b></button>
            <button type="button" class="map-node beach" data-facility-open="beach"><span>09</span><b data-i18n="scene.point.beach">Beach</b></button>
          </div>
          <div class="map-legend"><span class="map-legend-dot"></span><span data-i18n="location.mapLegend">Schematic demonstration map · select a location</span></div>
        </div>
      </section>

      <section class="booking-section" id="booking">
        <div class="booking-heading"><p class="eyebrow" data-i18n="booking.kicker">Your time by the sea</p><h2 data-i18n="booking.title1">Make room for <em data-i18n="booking.title2">something good.</em></h2><p data-i18n="booking.description">Plan a stay with our interactive demonstration. No real reservation or payment will be created.</p></div>
        <div class="booking-shell">
          <ol class="booking-progress" aria-label="Booking progress" data-i18n-aria-key="booking.progressLabel">
            ${["search","category","room","guest","summary","payment","confirmation"].map((step,i) => `<li class="${i === 0 ? "active" : ""}" data-step-marker="${i + 1}"><span>${i + 1}</span><b data-i18n="booking.progress.${step}">${step}</b></li>`).join("")}
          </ol>
          <form class="booking-form journey-form" id="booking-form" novalidate>
            <div class="booking-step active" data-booking-step="1">
              <div class="booking-step-heading"><span>01</span><div><p data-i18n="booking.progress.search">Search</p><h3 data-i18n="booking.chooseDates">Choose your dates</h3></div></div>
              <div class="booking-fields">
                <label class="booking-field"><span data-i18n="booking.checkin">CHECK IN</span><input id="check-in" name="checkin" type="date" required></label>
                <label class="booking-field"><span data-i18n="booking.checkout">CHECK OUT</span><input id="check-out" name="checkout" type="date" required></label>
                <label class="booking-field"><span data-i18n="booking.adults">ADULTS</span><div class="guest-stepper"><button type="button" data-guest-adjust="adults" data-guest-delta="-1" aria-label="Decrease adults" data-i18n-aria-key="booking.decreaseAdults">−</button><select id="adults-count" name="adults" aria-label="Number of adults" data-i18n-aria-key="booking.adultsLabel"><option value="1">1</option><option value="2" selected>2</option><option value="3">3</option><option value="4">4</option></select><button type="button" data-guest-adjust="adults" data-guest-delta="1" aria-label="Increase adults" data-i18n-aria-key="booking.increaseAdults">+</button></div></label>
                <label class="booking-field"><span data-i18n="booking.children">CHILDREN</span><div class="guest-stepper"><button type="button" data-guest-adjust="children" data-guest-delta="-1" aria-label="Decrease children" data-i18n-aria-key="booking.decreaseChildren">−</button><select id="children-count" name="children" aria-label="Number of children" data-i18n-aria-key="booking.childrenLabel"><option value="0" selected>0</option><option value="1">1</option><option value="2">2</option></select><button type="button" data-guest-adjust="children" data-guest-delta="1" aria-label="Increase children" data-i18n-aria-key="booking.increaseChildren">+</button></div></label>
                <label class="booking-field"><span data-i18n="booking.rooms">ROOMS</span><div class="guest-stepper"><button type="button" data-guest-adjust="rooms" data-guest-delta="-1" aria-label="Decrease rooms" data-i18n-aria-key="booking.decreaseRooms">−</button><select id="rooms-count" name="rooms" aria-label="Number of rooms" data-i18n-aria-key="booking.roomsLabel"><option value="1" selected>1</option><option value="2">2</option><option value="3">3</option></select><button type="button" data-guest-adjust="rooms" data-guest-delta="1" aria-label="Increase rooms" data-i18n-aria-key="booking.increaseRooms">+</button></div></label>
              </div>
              <p class="booking-feedback" id="booking-feedback" role="status" aria-live="polite"></p>
              <button class="button button-dark booking-next" type="button" data-next="2"><span data-i18n="booking.findRoom">Find a room</span> <span>→</span></button>
            </div>
            <div class="booking-step" data-booking-step="2">
              <div class="booking-step-heading"><span>02</span><div><p data-i18n="booking.progress.category">Category</p><h3 data-i18n="booking.categoryPrompt">Choose a feeling</h3></div></div>
              <div class="category-grid">
                ${[
                  ["deluxe","booking.category.deluxe","booking.category.note"],
                  ["luxury","booking.category.luxury","booking.category.note"],
                  ["premium","booking.category.premium","booking.category.premiumNote"],
                  ["family","booking.category.family","booking.category.familyNote"]
                ].map(([category,labelKey,noteKey], i) => `<button class="category-card" type="button" data-category="${category}"><span>0${i + 1}</span><strong data-i18n="${labelKey}">${labelKey}</strong><small data-i18n="${noteKey}">${noteKey}</small></button>`).join("")}
              </div>
              <div class="step-actions"><button class="booking-back" type="button" data-back="1" data-i18n="booking.back">Back</button><button class="button button-dark" type="button" data-next="3"><span data-i18n="booking.continue">Continue</span> <span>→</span></button></div>
            </div>
            <div class="booking-step" data-booking-step="3">
              <div class="booking-step-heading"><span>03</span><div><p data-i18n="booking.progress.room">Room</p><h3 data-i18n="booking.selectRoom">Select your room</h3></div></div>
              <div class="booking-room-grid" id="booking-room-grid"></div>
              <p class="booking-feedback" id="room-feedback" role="status" aria-live="polite"></p>
              <p class="booking-sample-note" data-i18n="booking.samplePrices">Sample prices only; no live availability is connected.</p>
              <div class="step-actions"><button class="booking-back" type="button" data-back="2" data-i18n="booking.back">Back</button><button class="button button-dark" type="button" data-next="4"><span data-i18n="booking.continue">Continue</span> <span>→</span></button></div>
            </div>
            <div class="booking-step" data-booking-step="4">
              <div class="booking-step-heading"><span>04</span><div><p data-i18n="booking.progress.guest">Guest</p><h3 data-i18n="booking.guestDetails">Your details</h3></div></div>
              <div class="booking-fields guest-fields">
                <label class="booking-field"><span data-i18n="booking.fullName">FULL NAME</span><input name="fullname" type="text" autocomplete="name" required></label>
                <label class="booking-field"><span data-i18n="booking.email">EMAIL</span><input name="email" type="email" autocomplete="email" required></label>
                <label class="booking-field"><span data-i18n="booking.phone">PHONE</span><input name="phone" type="tel" autocomplete="tel" required></label>
                <label class="booking-field"><span data-i18n="booking.country">COUNTRY</span><input name="country" type="text" autocomplete="country-name"></label>
              </div>
              <label class="booking-field booking-requests"><span data-i18n="booking.requests">ADDITIONAL REQUESTS (OPTIONAL)</span><textarea name="requests" rows="3" data-i18n-placeholder="booking.requestsPlaceholder" placeholder="Share a preference (optional)"></textarea></label>
              <p class="booking-feedback" id="guest-feedback" role="status"></p>
              <div class="step-actions"><button class="booking-back" type="button" data-back="3" data-i18n="booking.back">Back</button><button class="button button-dark" type="button" data-next="5"><span data-i18n="booking.review">Review booking</span> <span>→</span></button></div>
            </div>
            <div class="booking-step" data-booking-step="5">
              <div class="booking-step-heading"><span>05</span><div><p data-i18n="booking.progress.summary">Summary</p><h3 data-i18n="booking.reviewStay">Review your stay</h3></div></div>
              <div class="booking-summary" id="booking-summary"></div>
              <div class="step-actions"><button class="booking-back" type="button" data-back="4" data-i18n="booking.back">Back</button><button class="button button-dark" type="button" data-next="6"><span data-i18n="booking.toPayment">Continue to payment</span> <span>→</span></button></div>
            </div>
            <div class="booking-step" data-booking-step="6">
              <div class="booking-step-heading"><span>06</span><div><p data-i18n="booking.progress.payment">Payment</p><h3 data-i18n="payment.chooseMethod">Choose a demonstration method</h3></div></div>
              <div class="payment-options">
                <label class="payment-option"><input type="radio" name="payment" value="Visa" checked><span><b>Visa</b><small data-i18n="payment.cardDemo">Secure hosted checkout — demo</small></span></label>
                <label class="payment-option"><input type="radio" name="payment" value="Mastercard"><span><b>Mastercard</b><small data-i18n="payment.cardDemo">Secure hosted checkout — demo</small></span></label>
                <label class="payment-option"><input type="radio" name="payment" value="Airtel Money"><span><b>Airtel Money</b><small data-i18n="payment.mobileDemo">Mobile Money — provider approval required</small></span></label>
                <label class="payment-option"><input type="radio" name="payment" value="Moov Money"><span><b>Moov Money</b><small data-i18n="payment.mobileDemo">Mobile Money — provider approval required</small></span></label>
              </div>
              <label class="booking-field mobile-payment-phone" id="mobile-payment-phone" hidden>
                <span data-i18n="payment.phone">MOBILE MONEY PHONE</span>
                <input type="tel" name="paymentPhone" autocomplete="tel" data-i18n-placeholder="payment.phonePlaceholder" placeholder="+235 ...">
              </label>
              <p class="payment-disclaimer" data-i18n="payment.demoDisclaimer">Demonstration only. Do not enter real card details or payment credentials. No money will be transferred.</p>
              <p class="booking-feedback" id="payment-feedback" role="status" aria-live="polite"></p>
              <div class="step-actions"><button class="booking-back" type="button" data-back="5" data-i18n="booking.back">Back</button><button class="button button-dark" type="button" id="confirm-payment"><span data-i18n="payment.confirmDemo">Continue with demo</span> <span>→</span></button></div>
            </div>
            <div class="booking-step" data-booking-step="7">
              <div class="ticket" id="booking-ticket"></div>
              <div class="step-actions"><button class="booking-back" type="button" id="print-ticket" data-i18n="confirmation.print">Print confirmation</button><button class="booking-back" type="button" id="download-ticket" data-i18n="confirmation.download">Download PDF</button><button class="button button-dark" type="button" id="booking-reset"><span data-i18n="confirmation.return">Return to SOLÉRA</span> <span>↗</span></button></div>
            </div>
          </form>
        </div>
        <div class="personal-welcome" id="personal-welcome" hidden></div>
      </section>

      <section class="faq section-pad">
        <div class="faq-intro reveal"><p class="eyebrow">A few helpful things</p><h2>Good to <em>know.</em></h2><p>Something else on your mind? Our team is always happy to help.</p><a class="text-link" href="mailto:hello@solera.example">Get in touch ${arrow}</a></div>
        <div class="faq-list reveal">${faqs.map(([question, answer], i) => `<div class="faq-item"><h3><button type="button" class="faq-question" aria-expanded="false" aria-controls="faq-answer-${i}">${question}<span class="faq-icon" aria-hidden="true"></span></button></h3><div class="faq-answer" id="faq-answer-${i}" hidden><p>${answer}</p></div></div>`).join("")}</div>
      </section>
      <aside class="concierge" aria-label="SOLÉRA hotel assistant">
        <button class="concierge-toggle" id="concierge-toggle" type="button" aria-expanded="false" aria-controls="concierge-panel"><span>✦</span><b data-i18n="concierge.button">Hotel assistant</b></button>
        <div class="concierge-panel" id="concierge-panel" hidden>
          <div class="concierge-head"><div><span>SOLÉRA</span><strong data-i18n="concierge.title">Concierge</strong></div><button type="button" id="concierge-close" aria-label="Close assistant">×</button></div>
          <div class="concierge-messages" id="concierge-messages" aria-live="polite"><p class="assistant-message" data-i18n="concierge.welcome">Welcome. I can help with rooms, dining, the 24-hour experience or booking.</p></div>
          <div class="concierge-prompts">
            <button type="button" data-concierge="rooms" data-i18n="concierge.rooms">Rooms</button>
            <button type="button" data-concierge="booking" data-i18n="concierge.booking">How to book</button>
            <button type="button" data-concierge="dining" data-i18n="concierge.dining">Dining</button>
            <button type="button" data-concierge="facilities" data-i18n="concierge.facilities">Facilities</button>
          </div>
          <form class="concierge-compose" id="concierge-form">
            <label class="sr-only" for="concierge-input" data-i18n="concierge.inputLabel">Ask the SOLÉRA concierge</label>
            <input id="concierge-input" name="message" type="text" autocomplete="off" data-i18n-placeholder="concierge.inputPlaceholder" placeholder="Ask about rooms, facilities or your stay">
            <button type="submit" data-i18n="concierge.send">Send</button>
          </form>
        </div>
      </aside>
    </main>

    <footer class="footer">
      <div class="footer-main"><div class="footer-brand"><a class="brand brand-light" href="#top"><span class="brand-mark">S</span><span class="brand-name">SOLÉRA</span></a><p>Where the city<br>meets the sea.</p></div>
        <div class="footer-column"><span>EXPLORE</span><a href="#story">Our story</a><a href="#stay">Rooms & suites</a><a href="#experiences">Experiences</a><a href="#dining">Dining</a></div>
        <div class="footer-column"><span data-i18n="footer.address">CONTACT</span><p data-i18n="location.placeholder">A real-world address has not been configured.</p><span data-i18n="footer.contactPlaceholder">Contact details are demonstration placeholders.</span><a href="mailto:hello@solera.example">hello@solera.example</a></div>
        <div class="footer-column footer-social"><span data-i18n="footer.social">OFFICIAL CHANNELS</span><p data-i18n="footer.socialPlaceholder">Official social channels will be listed here when available.</p><span class="footer-demo" data-i18n="footer.demo">Fictional hotel · Demonstration website</span></div>
      </div>
      <div class="footer-bottom"><span>© <span id="current-year"></span> SOLÉRA HOTEL</span><span>MADE WITH THE MEDITERRANEAN IN MIND</span><a href="#top">BACK TO TOP ↑</a></div>
    </footer>
    <div class="room-comparison" id="room-comparison" role="dialog" aria-modal="true" aria-hidden="true" aria-label="Compare rooms">
      <button class="comparison-close" type="button" data-comparison-close aria-label="Close room comparison">×</button>
      <div class="comparison-head"><p class="eyebrow">Room collection</p><h2>Compare your <em>stay.</em></h2></div>
      <div class="comparison-grid" id="comparison-grid"></div>
    </div>
    <div class="lightbox" id="lightbox" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Gallery image viewer" data-i18n-aria-key="lightbox.label">
      <button class="lightbox-close" type="button" aria-label="Close gallery" data-i18n-aria-key="lightbox.close">×</button><button class="lightbox-arrow lightbox-prev" type="button" aria-label="Previous image" data-i18n-aria-key="lightbox.previous">←</button>
      <figure><img id="lightbox-image" alt=""><figcaption id="lightbox-caption"></figcaption></figure><button class="lightbox-arrow lightbox-next" type="button" aria-label="Next image" data-i18n-aria-key="lightbox.next">→</button><span class="lightbox-count" id="lightbox-count"></span>
    </div>
  `;
}
