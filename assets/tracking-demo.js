const demo = document.querySelector('.tracking-demo');
const button = demo?.querySelector('button');
if (button) {
  const still = demo.querySelector('img');
  let animation;
  button.addEventListener('click', () => {
    if (animation) {
      animation.remove();
      animation = undefined;
      if (still) still.hidden = false;
      button.textContent = 'Play tracking demo';
      return;
    }
    animation = document.createElement('img');
    animation.width = 1100;
    animation.height = 800;
    animation.alt = 'MATLAB simulation comparing estimated tracks with reference paths.';
    animation.src = button.dataset.trackingSrc;
    if (still) still.hidden = true;
    button.before(animation);
    button.textContent = 'Stop tracking demo';
  });
}
