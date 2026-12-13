const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('inquiry-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Project inquiry — ${data.get('service')}`);
  const body = encodeURIComponent(
`Hello,

I would like to discuss a project.

Name: ${data.get('name')}
Company: ${data.get('company') || 'Not provided'}
Email: ${data.get('email')}
Service: ${data.get('service')}

Project details:
${data.get('details')}

Regards,
${data.get('name')}`
  );
  window.location.href = `mailto:edgarmant@gmail.com?subject=${subject}&body=${body}`;
});