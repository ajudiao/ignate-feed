import styles from "./Post.module.css";
import { Avatar } from "./Avatar";
import { Comment } from "./Comment";

export function Post() {
  return (
    <article className={styles.post}>
      <header>
        <div className={styles.author}>
          <Avatar src="https://avatars.githubusercontent.com/u/225696652?v=4" />
          <div className={styles.authorInfo}>
            <strong>Andre Gideão</strong>
            <span>Web Developer</span>
          </div>
        </div>
        <time title="11 de maio do 2026" datetime="2026-12-29 08:13:30">
          Publicado há 1 hora
        </time>
      </header>

      <div className={styles.content}>
        <p>Ola pessoal </p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia officia
          repellendus facere vel aliquid repellat.
        </p>
        <p className={styles.link_social_media}>
          <a href="">anderdev.com</a>
        </p>
        <p className={styles.link_social_media}>
          <a href="">#novoprojecto</a> {' '}
          <a href="">#nlw</a> {' '}
          <a href="">Rocketseat</a>
        </p>
      </div>

      <form action="" className={styles.comentForm}>
        <strong>Deixa o seu Feedback</strong>

        <textarea name="" id="" placeholder="Deixa seu comentário">
            
        </textarea>
      </form>

        <Comment />

    </article>
  );
}
