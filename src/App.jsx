import { Header } from "./components/Header";
import styles from "./App.module.css";
import { Sidebar } from "./components/Sidebar";
import { Post } from "./components/Post";

const posts = [
  {
    id: 1,
    author: {
      avatar_url: "https://avatars.githubusercontent.com/u/178899953?s=96&v=4",
      name: "Andre Gideão",
      role: "Backend Developer",
    },
    content: [
      { type: "paragraph", content: "Fala galeraa 👋" },
      {
        type: "paragraph",
        content:
          "Acabei de subir mais um projeto no meu portifa. É um projeto que fiz no NLW Return, evento da Rocketseat. O nome do projeto é DoctorCare 🚀",
      },
      { type: "link", content: "https://github.com/ajudiao/ignate-feed" },
      { type: "paragraph", content: "Gostei muito do resultado final! 😍" },
    ],
    publishedAt: new Date("2026-12-04T13:30:30Z"),
  },
  {
    id: 2,
    author: {
      avatar_url: "https://avatars.githubusercontent.com/u/61896274?v=4",
      name: "Fernanda Kipper",
      role: "Web Developer",
    },
    content: [
      { type: "paragraph", content: "Fala galeraa 👋" },
      {
        type: "paragraph",
        content:
          "Acabei de subir mais um projeto no meu portifa. É um projeto que fiz no NLW Return, evento da Rocketseat. O nome do projeto é DoctorCare 🚀",
      },
      { type: "link", content: "https://github.com/ajudiao/ignate-feed" },
      { type: "paragraph", content: "Gostei muito do resultado final! 😍" },
    ],
    publishedAt: new Date("2026-12-04T13:30:30Z"),
  },
];

export function App() {
  return (
    <div>
      <Header />

      <div className={styles.wrapper}>
        <Sidebar />

        <main>
          {posts.map((post) => (
            <Post key={post.id} post={post} />
          ))}
        </main>
      </div>
    </div>
  );
}
