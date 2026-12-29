import { ThumbsUp, Trash } from "phosphor-react";
import { Avatar } from "./Avatar";
import styles from "./Comment.module.css";
import { useState } from "react";

export function Comment({ content }) {
  const [isHoverGreen, newIsHoverGreen] = useState(false);

  return (
    <div className={styles.coment}>
      <Avatar
        hasBorder
        src="https://avatars.githubusercontent.com/u/178899953?s=96&v=4"
        alt="Texto"
      />

      <div className={styles.comentBox}>
        <div className={styles.comentContent}>
          <header className={styles.header}>
            <div className={styles.authorAndTime}>
              <strong>André</strong>
              <time title="04 Jan 2026" dateTime="2026-01-04 14:30:30">
                Cerca de 1h atrás
              </time>
            </div>
            <button title="Deletar comentário">
              <Trash size={24} />
            </button>
          </header>
          <p>{content}</p>
        </div>
        <footer>
          <button>
            <div className={styles.likeContainer}>
              <ThumbsUp className={styles.regular} weight="regular" size={24} />
              <ThumbsUp className={styles.filled} weight="fill" size={24} />
            </div>

            <span>24</span>
          </button>
        </footer>
      </div>
    </div>
  );
}
