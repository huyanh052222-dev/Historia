/**
 * Status line: a seamless scrolling marquee while audio plays, a static
 * "Đang tạm dừng" otherwise. Purely decorative text (screen readers get the
 * state from the play button's label).
 */
const MESSAGE = '♪ Đang phát — hoà mình vào không khí mùa Giáng sinh';

export function NowPlaying({ isPlaying }: { isPlaying: boolean }) {
  return (
    <div className="music-marquee" aria-hidden="true">
      {isPlaying ? (
        <div className="music-marquee__track">
          <span className="music-marquee__text">{MESSAGE}</span>
          <span className="music-marquee__text">{MESSAGE}</span>
        </div>
      ) : (
        <span className="music-marquee__static">Đang tạm dừng</span>
      )}
    </div>
  );
}
