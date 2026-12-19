// 작은 DOM 헬퍼 + 영상 지연 로딩 공용 모듈.

export const $ = (sel, root = document) => root.querySelector(sel);

export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') node.className = v;
    else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
  for (const c of children.flat(Infinity)) node.append(c instanceof Node ? c : document.createTextNode(c));
  return node;
}

export const mediaSrc = (name) => `assets/media/${name}.mp4`;
export const posterSrc = (name) => `assets/posters/${name}.jpg`;

/** 영상 이름을 video 요소에 연결한다. 파일이 없으면 poster 없이 조용히 넘어간다. */
export function bindVideo(video, name) {
  video.dataset.media = name;
  video.poster = posterSrc(name);
  video.src = mediaSrc(name);
  video.load();
}

/** 화면에 보일 때만 재생, 벗어나면 멈춰 배터리와 데이터를 아낀다. */
export function lazyPlay(videos) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) {
        if (!target.src && target.dataset.media) bindVideo(target, target.dataset.media);
        if (!reduce) target.play().catch(() => {});
      } else target.pause();
    }
  }, { rootMargin: '120px' });
  videos.forEach((v) => { v.muted = true; io.observe(v); });
  return io;
}
