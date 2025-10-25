
function setBgFromList(el, list){
  if (!list || !list.length) return;
  let i = 0;
  const tryLoad = () => {
    const url = list[i];
    const test = new Image();
    test.onload = () => { el.style.backgroundImage = `url('${url}')`; };
    test.onerror = () => { i++; if (i < list.length) tryLoad(); };
    test.src = url;
  };
  tryLoad();
}
document.querySelectorAll('.hero-bg, .section-bg').forEach(el => {
  try { const list = JSON.parse(el.getAttribute('data-images') || '[]'); setBgFromList(el, list); } catch(e){}
});
document.querySelectorAll('img[data-images]').forEach(img => {
  let list = []; try { list = JSON.parse(img.getAttribute('data-images') || '[]'); } catch(e){}
  if (!list.length) return;
  let i = 0;
  const tryLoad = () => { img.src = list[i]; img.onerror = () => { i++; if (i < list.length) tryLoad(); };};
  tryLoad();
});
