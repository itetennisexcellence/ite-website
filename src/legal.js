const UPDATED = '5 December 2026';
const OP = 'ITE · International Tennis Excellence, Hyderabad, Telangana, India';

const shell = (title, body) => `
  <article>
    <a class="back" href="#top">← Back to home</a>
    <h1>${title}</h1>
    <p class="date">Last updated: ${UPDATED}</p>
    ${body}
  </article>`;

export function renderLegal(page, email) {
  const mail = `<a href="mailto:${email}">${email}</a>`;
  if (page === 'privacy') return shell('Privacy Policy', `
    <p>This policy explains how ITE · International Tennis Excellence ("ITE", "we", "us") handles information when you visit this website. The website is operated by ${OP}.</p>
    <h2>1. What we collect</h2>
    <p>This website has no accounts, comments or payments, and does not ask you for personal information. We do not use analytics, advertising or social-media tracking tools on it.</p>
    <p>If you contact us by email, phone or WhatsApp, we receive the details you choose to share (such as your name, number, email address and message) and use them only to reply to you and to organise ITE events you sign up for.</p>
    <h2>2. Registration forms</h2>
    <p>Event registration may be handled through a separate form (for example Google Forms). Information you submit there is used to organise the event: draws, team allocation, scheduling and match-day communication. That form's provider also processes the data under its own privacy policy.</p>
    <h2>3. Technical data</h2>
    <p>The website is hosted by Vercel Inc. When you load a page, the host automatically processes technical data such as your IP address, browser type, requested page and time of request, to deliver the site and keep it secure. This data may be processed on servers outside India.</p>
    <h2>4. Links to other services</h2>
    <p>Links to Instagram, YouTube, WhatsApp, Google Maps and email open those services, which have their own privacy policies. Fonts and images on this site are served from the site itself.</p>
    <h2>5. Photos</h2>
    <p>Photos from ITE events may appear on this website and our social channels. If you would like a photo of you removed, email ${mail} and we will take it down.</p>
    <h2>6. Sharing and retention</h2>
    <p>We do not sell personal information. We share it only with service providers that help us run ITE, or where required by law, and keep it only as long as needed for the purpose it was given.</p>
    <h2>7. Your rights</h2>
    <p>Subject to applicable law, including India's Digital Personal Data Protection Act, 2023, you may ask us to confirm what personal data we hold about you, correct or erase it, or withdraw consent. Contact ${mail}.</p>
    <h2>8. Changes</h2>
    <p>We will update this page if the website changes (for example, if analytics or forms are added on the site) and revise the date above.</p>`);
  if (page === 'terms') return shell('Terms of Use', `
    <p>By using this website you agree to these terms. The website is operated by ${OP}.</p>
    <h2>1. Use of the website</h2>
    <p>You may browse the site for personal, non-commercial purposes. Please don't attempt to disrupt, probe or gain unauthorised access to it, or use it unlawfully.</p>
    <h2>2. Event information</h2>
    <p>Dates, venues, teams, captains, formats and results are published in good faith and may change. The organisers' decisions on event matters are final. Official updates are shared with participants directly and through the ITE WhatsApp community.</p>
    <h2>3. Names, logos and photos</h2>
    <p>The ITE name, crest and site design belong to ITE. Partner names and logos belong to their owners and are shown with their support of ITE events. Team names honour legends of tennis and do not imply any affiliation with or endorsement by those players.</p>
    <h2>4. External links</h2>
    <p>We are not responsible for the content or practices of external websites and apps we link to.</p>
    <h2>5. Liability</h2>
    <p>To the extent permitted by law, ITE is not liable for indirect or consequential loss arising from use of this website.</p>
    <h2>6. Governing law</h2>
    <p>These terms are governed by the laws of India. Courts at Hyderabad have jurisdiction.</p>
    <h2>7. Contact</h2>
    <p>${mail}</p>`);
  return shell('Cookie Policy', `
    <p>This website does not set cookies and does not store information in your browser. It uses no analytics, advertising or social-media tracking, so there is nothing to consent to and no cookie banner.</p>
    <p>If that changes, we'll ask for your consent first and update this page.</p>
    <h2>Server logs</h2>
    <p>Our hosting provider processes technical request data such as IP addresses to serve and secure the site. See the <a href="#/privacy">Privacy Policy</a>.</p>
    <h2>Contact</h2>
    <p>${mail}</p>`);
}
