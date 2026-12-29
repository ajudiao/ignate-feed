import styles from "./Post.module.css";
import { Avatar } from "./Avatar";
import { Comment } from "./Comment";
import { useState } from "react";
import { formatDateToNow } from "../utils/formatDateToNow.js";
import { formatDate } from "../utils/formatDate";

export function Post({ post }) {
  const [comments, setComments] = useState(["Post muito bacana, hein?!"]);

  const [newCommentText, setNewCommentText] = useState("");

  // const formattedPostPublicationDate = new Intl.DateTimeFormat("pt-AO", {
  //   timeZone: "Africa/Luanda",
  //   dateStyle: "long",
  //   timeStyle: "short",
  // }).format(new Date(post.publishedAt));

  return (
    <article className={styles.post}>
      <header>
        <div className={styles.author}>
          <Avatar hasBorder={false} src={post.author.author_url} />
          <div className={styles.authorInfo}>
            <strong>{post.author.name}</strong>
            <span>{post.author.role}</span>
          </div>
        </div>
        <time
          title={formatDate(post.publishedAt)}
          dateTime={new Date(post.publishedAt).toISOString()}
        >
          Publicado {formatDateToNow(post.publishedAt)}
        </time>
      </header>

      <div className={styles.content}>
        {post.content.map((line) => {
          if (line.type === "paragraph")
            return <p key={line.content}>{line.content}</p>;
          else if (line.type === "link")
            return (
              <p key={line.content}>
                <a href="#">{line.content}</a>
              </p>
            );
        })}
      </div>

      <form action="" className={styles.comentForm}>
        <strong>Deixa o seu Feedback</strong>

        <textarea name="" id="" placeholder="Deixa seu comentário"></textarea>

        <footer>
          <button type="submit">Publicar</button>
        </footer>
      </form>

      <div className={styles.comentsList}>
        {comments.map((coment) => {
          return <Comment key={coment} content={coment} />;
        })}
      </div>
    </article>
  );
}
