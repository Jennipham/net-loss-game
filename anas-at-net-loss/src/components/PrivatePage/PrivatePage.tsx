
import "./PrivatePage.css";

interface PrivatePageProps {
  message: string;
}

export default function PrivatePage({ message }: PrivatePageProps) {
  return (
    <section className="private-page">
      <div className="private-page__background" />

      <div className="private-page__content">

        <div className="private-page__eyebrow">
          <span />
          FOR ANAS
          <span />
        </div>

        <div className="private-page__header">
          <span className="private-page__icon">💌</span>
          <h1>
            I've been working on
            <span>something for you!</span>
          </h1>
        </div>

        <div className="private-page__divider">
          <span />
          <span>♥</span>
          <span />
        </div>

        <div className="private-page__body">
          {message.split("\n").map((paragraph, index) => (
            paragraph.trim() !== "" ? (
              <p key={index}>{paragraph}</p>
            ) : (
              <div key={index} className="private-page__paragraph-space" />
            )
          ))}
        </div>

        <div className="private-page__signoff">
          <span>Love from,</span>
          <strong>JP Morgan 💜</strong>
        </div>

        <div className="private-page__footer">
          <span>ANAS HAS NO BIRDIES</span>
          <span>♥</span>
          <span>MADE FOR ANAS</span>
        </div>

      </div>
    </section>
  );
}
