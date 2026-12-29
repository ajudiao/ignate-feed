import { Trash } from "phosphor-react";
import { Avatar } from "./Avatar";
import styles from "./Comment.module.css";

export function Comment() {
  return (
    <div className={styles.comment}>
      <Avatar src="https://avatars.githubusercontent.com/u/225696652?v=4" />

      <div className={styles.commentBox}>
        <div className={styles.commentContent}>
          <header>
            <div className={styles.authorAndTime}>
              <strong>Andre Gideao</strong>
              <time title="11 de maio do 2026" datetime="2026-12-29 08:13:30">
                Comentado há 1 hora
              </time>
            </div>

            <button>
               <Trash />
            </button>
          </header>
        </div>
      </div>
    </div>
  );
}
