document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('#menuToggle');
  const navLinks = document.querySelector('#navLinks');
  const modal = document.querySelector('#detailModal');
  const modalTitle = document.querySelector('#modalTitle');
  const modalDetail = document.querySelector('#modalDetail');
  const closeButtons = document.querySelectorAll('[data-close="modal"]');
  const detailButtons = document.querySelectorAll('.detail-button');
  const filterButtons = document.querySelectorAll('[data-filter]');
  const activityCards = document.querySelectorAll('#activityGrid .info-card');
  const faqButtons = document.querySelectorAll('.faq-question');
  const plannerForm = document.querySelector('#tripPlanner');
  const plannerResult = document.querySelector('#plannerResult');

  function closeMenu() {
    if (!navLinks || !menuToggle) return;
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }

  function openModal(title, detail) {
    if (!modal || !modalTitle || !modalDetail) return;
    modalTitle.textContent = title;
    modalDetail.textContent = detail;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    const closeButton = modal.querySelector('.modal-close');
    if (closeButton) closeButton.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  detailButtons.forEach((button) => {
    button.addEventListener('click', () => {
      openModal(
        button.dataset.title || 'Prototype details',
        button.dataset.detail || 'More information would appear here in the final website.'
      );
    });
  });

  closeButtons.forEach((button) => {
    button.addEventListener('click', closeModal);
  });

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target.dataset.close === 'modal') closeModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && modal.classList.contains('open')) closeModal();
  });

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((chip) => chip.classList.remove('active'));
      button.classList.add('active');

      activityCards.forEach((card) => {
        const categories = card.dataset.category || '';
        const shouldShow = filter === 'all' || categories.includes(filter);
        card.classList.toggle('hidden', !shouldShow);
      });
    });
  });

  faqButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('open');
      button.setAttribute('aria-expanded', String(isOpen));
    });
  });

  const itineraryOptions = {
    family: {
      title: 'Family-friendly Taniti plan',
      items: ['Stay in a hotel near Taniti City or Yellow Leaf Bay.', 'Spend one day at the beach, one day at the museum, and one day on a guided rainforest or volcano tour.', 'Use taxis, rental cars, or walkable areas near Merriton Landing for easier movement.']
    },
    couple: {
      title: 'Couple or honeymoon plan',
      items: ['Choose a bed and breakfast, resort, private condo, or beach house.', 'Combine beach time, snorkeling, a helicopter ride, and dinner near Merriton Landing.', 'Review alcohol service hours and transportation before planning late-night activities.']
    },
    adventure: {
      title: 'Adventure-focused Taniti plan',
      items: ['Prioritize rainforest hikes, zip-lining, snorkeling, boat tours, and a volcano visit.', 'Plan transportation in advance if activities are outside Taniti City.', 'Pack for mixed terrain because Taniti has beaches, rainforest, and a mountainous interior.']
    },
    business: {
      title: 'Business traveler plan',
      items: ['Choose a hotel with easy access to Taniti City and transportation.', 'Use free time for nearby restaurants, beaches, or a short sightseeing tour.', 'Check currency, hospital, and safety information before arrival.']
    }
  };

  if (plannerForm && plannerResult) {
    plannerForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const travelerType = document.querySelector('#travelerType').value;
      const stayLength = document.querySelector('#stayLength').value;
      const interest = document.querySelector('#primaryInterest').value;
      const option = itineraryOptions[travelerType];
      const stayText = stayLength === 'short' ? 'short stay' : stayLength === 'long' ? 'longer stay' : 'standard 5-7 day stay';
      const interestText = interest === 'beach' ? 'beach and relaxation' : interest === 'nature' ? 'rainforest and volcano activities' : interest === 'culture' ? 'culture and local food' : 'a balanced mix of activities';

      plannerResult.innerHTML = `
        <h3>${option.title}</h3>
        <p>This sample plan is optimized for a ${stayText} with a focus on ${interestText}.</p>
        <ul>
          ${option.items.map((item) => `<li>${item}</li>`).join('')}
        </ul>
        <p><strong>Next step:</strong> review activities, lodging, transportation, and FAQs before booking.</p>
      `;
    });
  }
});
