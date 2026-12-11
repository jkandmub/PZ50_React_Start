import WelcomeMessage from "./components/WelcomeMessage.jsx";
const studentName = "Роман";
const courseName = "Курс по BTS";
export default function App() {
  return <main className="shell">
    <p className="eyebrow">React </p>
    <h1>Моя первая прослушенная песня Бтс</h1>
    <p className="lead">Меня зовут {studentName}. Я изучаю {courseName}.</p>
    <section className="panel">
      <h2>Песни моей любимой группы</h2>
      <ul><li>Black swan</li><li>Dynamite</li><li>No More Dream</li></ul>
      <WelcomeMessage />
    </section>
  </main>;
}
