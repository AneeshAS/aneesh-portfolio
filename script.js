const filters = document.querySelector('.filters');
const buttons = Array.from(filters.querySelectorAll('button'));
const projects = Array.from(document.querySelectorAll('.project'));

filters.hidden = false;
filters.addEventListener('click', (event) => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected) return;

  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  for (const project of projects) {
    const topics = project.dataset.topic.split(' ');
    project.hidden = selected.dataset.filter !== 'all' && !topics.includes(selected.dataset.filter);
  }
});
