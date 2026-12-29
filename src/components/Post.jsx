import styles from "./Post.module.css";
import { Avatar } from "./Avatar";
import { Comment } from "./Comment";
import { useState } from "react";
import { formatDateToNow } from "../utils/formatDateToNow.js";
import { formatDate } from "../utils/formatDate";

export function Post({ post }) {
  const [comments, setComments] = useState([]);

  const [newCommentText, setNewCommentText] = useState("");

  function handleCreateNewComment(event) {
    // Previne o comportamento padrão do formulário (recarregar a página).
    event.preventDefault();

    // event.target retorna o formulário que acionou o evento submit.
    const form = event.target;

    // form.comment retorna o campo cujo atributo name é "comment".
    const content = form.comment.value;

    setComments([
      ...comments,
      {
        id: crypto.randomUUID(),
        content,
        createdAt: new Date().toISOString(),
      },
    ]);

    // Limpa o campo de comentário após a submissão.
    // form.comment.value = "";

    setNewCommentText("");
  }

  function handleNewCommentChange(event) {
    setNewCommentText(event.target.value);
  }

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

      <form onSubmit={handleCreateNewComment} className={styles.comentForm}>
        <strong>Deixa o seu Feedback</strong>

        <textarea
          name="comment"
          placeholder="Escreva um comentário..."
          onChange={handleNewCommentChange}
          value={newCommentText}
        ></textarea>

        <footer>
          <button type="submit">Publicar</button>
        </footer>
      </form>

      <div className={styles.comentsList}>
        {comments.length > 0 ? (
          comments.map((comment) => (
            <Comment
              key={comment.id}
              content={comment.content}
              createdAt={comment.createdAt}
            />
          ))
        ) : (
          <p className={styles.noComments}>
            Ainda não existem comentários. Seja o primeiro a comentar!
          </p>
        )}
      </div>
    </article>
  );
}
