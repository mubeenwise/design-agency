const studioEmailAddress = studioContact.email.trim();
const studioBookingUrl = studioContact.bookingUrl.trim();
const studioBookingLink = document.querySelector('#studio-booking');
const studioHomepageAction = document.querySelector('[data-studio-primary]');

if (studioBookingLink && studioBookingUrl) {
  studioBookingLink.href = studioBookingUrl;
  studioBookingLink.hidden = false;
  document.querySelector('#contact-availability').textContent = studioEmailAddress
    ? 'Book an introductory call or email the studio. Include your project brief if you have one.'
    : 'Book an introductory call to discuss your project.';
}

if (studioHomepageAction && (studioEmailAddress || studioBookingUrl)) {
  studioHomepageAction.href = 'contact.html#contact-options';
  studioHomepageAction.firstChild.textContent = 'Contact the studio ';
}

const studioBriefDraft = document.querySelector('#brief-email-draft');
if (studioBriefDraft && studioEmailAddress) {
  document.querySelector('#brief-form').addEventListener('submit', () => {
    const brief = document.querySelector('#brief-output').value;
    studioBriefDraft.href = 'mailto:' + studioEmailAddress
      + '?subject=' + encodeURIComponent('Fieldwork Studio project inquiry')
      + '&body=' + encodeURIComponent(brief);
    studioBriefDraft.hidden = false;
  });
}

const studioReviewGrid = document.querySelector('[data-studio-reviews]');
if (studioReviewGrid && studioTestimonials.length) {
  for (const { quote, name, role, company } of studioTestimonials) {
    const card = document.createElement('figure');
    const quotation = document.createElement('blockquote');
    const attribution = document.createElement('figcaption');
    quotation.textContent = quote;
    attribution.textContent = [name, role, company].filter(Boolean).join(' · ');
    card.append(quotation, attribution);
    studioReviewGrid.append(card);
  }
  studioReviewGrid.closest('section').hidden = false;
}
