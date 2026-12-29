
(() => {
 const popup = document.querySelector('#selectionCount');
 const scene = document.querySelector('.scene');
 const viewport = scene.querySelector('.model-viewport');
 const status = scene.querySelector('.status');
 const toolbar = scene.querySelector('.toolbar');
 const update = () => {
  const container = (viewport.offsetHeight ? viewport : scene).getBoundingClientRect();
  const tools = toolbar.getBoundingClientRect();
  const top = tools.height > 1 ? Math.max(container.top, tools.bottom) : container.top;
  const bottom = Math.min(container.bottom, status.getBoundingClientRect().top);
  popup.style.setProperty('--popup-bottom', Math.max(8, container.bottom - bottom + 8) + 'px');
  popup.style.setProperty('--popup-room', Math.max(0, bottom - top - 16) + 'px');
 };
 const observer = new ResizeObserver(update);
 for (const element of [scene,viewport,status,toolbar]) observer.observe(element);
 new MutationObserver(update).observe(scene,{attributes:true,attributeFilter:['data-panel','data-measuring']});
 update();
})();

