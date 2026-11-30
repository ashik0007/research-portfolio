const controls = document.querySelector('.research-filter');
if (controls) {
  const select = controls.querySelector('select');
  const output = controls.querySelector('output');
  const cards = [...document.querySelectorAll('article[data-topics]')];
  function update() {
    let visible = 0;
    for (const card of cards) {
      card.hidden = Boolean(select.value) && !JSON.parse(card.dataset.topics).includes(select.value);
      if (!card.hidden) visible++;
    }
    output.textContent = visible + (visible === 1 ? ' project' : ' projects');
  }
  select.addEventListener('change', update);
  controls.hidden = false;
  update();
}
