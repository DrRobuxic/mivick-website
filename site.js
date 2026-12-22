(() => {
  'use strict';
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  // Mobile menu. Without JavaScript the links stay visible.
  const header = $('.header');
  const menu = $('.menu');
  const nav = $('.nav-links');
  if (header && menu && nav) {
    header.classList.add('has-js');
    menu.hidden = false;
    const setMenu = open => {
      nav.classList.toggle('open', open);
      menu.setAttribute('aria-expanded', String(open));
      menu.textContent = open ? 'Close ×' : 'Menu +';
    };
    menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    nav.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
    document.addEventListener('pointerdown', event => { if (!header.contains(event.target)) setMenu(false); });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
    });
  }

  // Workflow examples on the home and examples pages.
  const scenarios = {
    inquiries: ['From inquiry to next step.', 'Keep a new customer request together, so your team knows who needs a reply.',
      [['Capture the request', 'Website inquiry'], ['Review service & location', 'Team review'], ['Assign the next action', 'Follow-up']]],
    bookings: ['From request to booking.', 'Keep the preferred time and job details together before you confirm.',
      [['Request a time', 'Booking form'], ['Check availability', 'Team review'], ['Confirm with the customer', 'Confirmation']]],
    jobs: ['From booked job to done.', 'Give the team one place to see what needs doing and what happened.',
      [['Record the job', 'Location & notes'], ['Assign the work', 'Team view'], ['Close and follow up', 'Status update']]]
  };
  $$('[data-demo]').forEach(demo => {
    const tabs = $$('[data-scenario]', demo);
    tabs.forEach(tab => {
      tab.hidden = false;
      tab.addEventListener('click', () => {
        const [title, description, steps] = scenarios[tab.dataset.scenario];
        tabs.forEach(other => other.setAttribute('aria-pressed', String(other === tab)));
        $('[data-demo-title]', demo).textContent = title;
        $('[data-demo-description]', demo).textContent = description;
        $$('[data-demo-steps] li', demo).forEach((item, index) => {
          $('b', item).textContent = steps[index][0];
          $('small', item).textContent = steps[index][1];
        });
      });
    });
  });

  const copy = async (text, status, success, failure) => {
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = success;
    } catch {
      status.textContent = failure;
    }
  };

  const emailButton = $('[data-copy-email]');
  if (emailButton) {
    emailButton.hidden = false;
    emailButton.addEventListener('click', () => copy('alinoor@mivick.com', $('[data-email-status]'),
      'Email address copied.', 'Could not copy. Please select the address above.'));
  }

  // Contact form: builds an email draft in the browser. Nothing is sent or stored.
  const form = $('[data-inquiry]');
  if (form) {
    form.hidden = false;
    const interest = new URLSearchParams(location.search).get('interest');
    const select = form.elements.interest;
    if (interest && [...select.options].some(option => option.value === interest)) select.value = interest;

    const preview = $('[data-draft-preview]', form);
    const draft = $('[data-draft-text]', form);
    const status = $('[data-form-status]', form);
    const openLink = $('[data-open-draft]', form);

    // A changed field makes the prepared draft stale, so hide it.
    form.addEventListener('input', () => { preview.hidden = true; status.textContent = ''; });

    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const value = key => String(data.get(key) || '').trim();
      const subject = `Mivick project inquiry — ${value('business') || value('name')}`;
      const body = [
        'Hello Mivick,', '',
        `My name is ${value('name')}.`,
        `Email: ${value('email')}`,
        ...(value('business') ? [`Business: ${value('business')}`] : []),
        `Interested in: ${value('interest')}`, '',
        'What I would like to improve:', value('brief'), '',
        'Thank you.'
      ].join('\n');
      draft.value = `Subject: ${subject}\n\n${body}`;
      openLink.href = `mailto:alinoor@mivick.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      preview.hidden = false;
      $('h3', preview).focus();
    });

    $('[data-copy-draft]', form).addEventListener('click', () => copy(draft.value, status,
      'Message copied.', 'Could not copy. Please select the message and copy it.'));
  }
})();
