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
      role: "Frontend Developer",
    },
    content: [
      { type: "paragraph", content: "Mais um desafio concluído! 💻" },
      {
        type: "paragraph",
        content:
          "Hoje terminei um projeto utilizando React.js e TypeScript. Foi uma ótima oportunidade para praticar componentização, hooks e organização de código.",
      },
      {
        type: "paragraph",
        content:
          "Cada projeto é uma oportunidade de aprender algo novo. O próximo desafio já está a caminho! 🚀",
      },
    ],
    publishedAt: new Date("2026-12-05T09:15:00Z"),
  },
  {
    id: 3,
    author: {
      avatar_url: "https://avatars.githubusercontent.com/u/583231?v=4",
      name: "Linus Torvalds",
      role: "Software Engineer",
    },
    content: [
      { type: "paragraph", content: "Uma reflexão sobre programação..." },
      {
        type: "paragraph",
        content:
          "Escrever código que funciona é importante, mas escrever código que outras pessoas conseguem entender e manter é igualmente essencial.",
      },
      {
        type: "paragraph",
        content:
          "Não compliques aquilo que pode ser resolvido de forma simples. A simplicidade também é uma competência de um bom programador.",
      },
    ],
    publishedAt: new Date("2026-12-06T14:20:00Z"),
  },
  {
    id: 4,
    author: {
      avatar_url: "https://avatars.githubusercontent.com/u/810438?v=4",
      name: "Addy Osmani",
      role: "Engineering Manager",
    },
    content: [
      { type: "paragraph", content: "Performance importa! ⚡" },
      {
        type: "paragraph",
        content:
          "Tenho estudado mais sobre otimização de aplicações web, especialmente carregamento de páginas, divisão de código e lazy loading.",
      },
      {
        type: "paragraph",
        content:
          "Uma aplicação não precisa apenas de funcionar bem. Também precisa oferecer uma boa experiência aos utilizadores.",
      },
    ],
    publishedAt: new Date("2026-12-07T11:45:00Z"),
  },
  {
    id: 5,
    author: {
      avatar_url: "https://avatars.githubusercontent.com/u/11613311?v=4",
      name: "Kent C. Dodds",
      role: "Full Stack Developer",
    },
    content: [
      { type: "paragraph", content: "Aprender fazendo é o caminho! 📚" },
      {
        type: "paragraph",
        content:
          "Esta semana comecei a implementar testes automatizados numa API com Node.js. Estou a utilizar Vitest para testar as regras de negócio e garantir que tudo continua a funcionar corretamente.",
      },
      {
        type: "paragraph",
        content:
          "Ainda tenho muito para aprender, mas cada pequeno progresso conta. Nunca parem de estudar! 🚀",
      },
      {
        type: "link",
        content: "https://vitest.dev/",
      },
    ],
    publishedAt: new Date("2026-12-08T16:10:00Z"),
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
