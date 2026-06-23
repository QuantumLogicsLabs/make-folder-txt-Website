export default function VideoEmbed({ videoId, start = 0, title }) {
  const src = `https://www.youtube.com/embed/${videoId}${start ? `?start=${start}` : ''}`
  return (
    <div className="video-frame">
      <div className="code-block-bar">
        <span>VIDEO GUIDE</span>
        <a
          className="copy-btn"
          href={`https://www.youtube.com/watch?v=${videoId}${start ? `&t=${start}s` : ''}`}
          target="_blank"
          rel="noreferrer"
        >
          watch on youtube ↗
        </a>
      </div>
      <div className="video-frame-body">
        <iframe
          src={src}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    </div>
  )
}
