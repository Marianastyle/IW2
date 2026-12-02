import { useMemo, useState } from "react";
import { questions } from "./questions";
import "./App.css";

type Screen = "start" | "quiz" | "result";

export default function App() {
  const [screen, setScreen] = useState<Screen>("start");
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(questions.length).fill(null));
  const [showFeedback, setShowFeedback] = useState(false);

  const question = questions[current];
  const score = useMemo(
    () => answers.reduce((total, answer, index) => total + (answer === questions[index].answer ? 1 : 0), 0),
    [answers]
  );
  const answeredCount = answers.filter((answer) => answer !== null).length;
  const passed = score >= 14;

  function startQuiz() {
    setCurrent(0);
    setSelected(null);
    setAnswers(Array(questions.length).fill(null));
    setShowFeedback(false);
    setScreen("quiz");
  }

  function submitAnswer() {
    if (selected === null || showFeedback) return;
    const updated = [...answers];
    updated[current] = selected;
    setAnswers(updated);
    setShowFeedback(true);
  }

  function nextQuestion() {
    if (current === questions.length - 1) {
      setScreen("result");
      return;
    }
    setCurrent((value) => value + 1);
    setSelected(null);
    setShowFeedback(false);
  }

  return (
    <main className="page-shell">
      <div className="decor decor-one" />
      <div className="decor decor-two" />
      <div className="quiz-wrap">
        <header className="brand-row">
          <div className="brand-mark">{"</>"}</div>
          <div>
            <p className="eyebrow">DESAFIO DE PROGRAMAÇÃO</p>
            <h1>Code<span>Quiz</span></h1>
          </div>
          <div className="top-pill">TypeScript · NestJS · React</div>
        </header>

        {screen === "start" && (
          <section className="start-card">
            <div className="hero-icon">{"{"}<span>?</span>{"}"}</div>
            <p className="eyebrow green-text">PREPARE-SE PARA O DESAFIO</p>
            <h2>Teste seus conhecimentos<br />em desenvolvimento web!</h2>
            <p className="intro">Responda às 20 questões, acumule pontos e descubra se você está pronto para avançar.</p>
            <div className="stats-grid">
              <div><strong>20</strong><span>Questões</span></div>
              <div><strong>5</strong><span>Alternativas</span></div>
              <div><strong>14</strong><span>Para aprovar</span></div>
            </div>
            <button className="primary-button start-button" onClick={startQuiz}>Começar quiz <span>→</span></button>
            <p className="small-note">Cada resposta correta vale 1 ponto · Aprovação a partir de 70%</p>
          </section>
        )}

        {screen === "quiz" && (
          <section className="quiz-card">
            <div className="quiz-meta">
              <span className="question-counter">QUESTÃO <b>{String(current + 1).padStart(2, "0")}</b> <i>/ 20</i></span>
              <span className="topic-tag">{question.topic}</span>
            </div>
            <div className="progress-track"><div className="progress-fill" style={{ width: `${((current + 1) / questions.length) * 100}%` }} /></div>
            <div className="question-heading">
              <span className="question-number">{String(current + 1).padStart(2, "0")}</span>
              <h2>{question.question}</h2>
            </div>
            <p className="choose-label">ESCOLHA UMA ALTERNATIVA</p>
            <div className="options-list">
              {question.options.map((option, index) => {
                const isCorrect = index === question.answer;
                const isSelected = selected === index;
                let className = "option";
                if (showFeedback && isCorrect) className += " correct";
                else if (showFeedback && isSelected) className += " wrong";
                else if (isSelected) className += " selected";
                return (
                  <button key={index} className={className} onClick={() => !showFeedback && setSelected(index)} disabled={showFeedback}>
                    <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                    <span className="option-text">{option}</span>
                    {showFeedback && isCorrect && <span className="option-status">✓</span>}
                    {showFeedback && isSelected && !isCorrect && <span className="option-status">×</span>}
                  </button>
                );
              })}
            </div>
            {showFeedback && (
              <div className={`feedback ${selected === question.answer ? "feedback-good" : "feedback-bad"}`}>
                <strong>{selected === question.answer ? "Muito bem! Resposta correta." : "Não foi dessa vez!"}</strong>
                <p>{question.explanation}</p>
              </div>
            )}
            <div className="card-footer">
              <span className="score-live">● <b>{score}</b> pontos</span>
              {!showFeedback ? (
                <button className="primary-button submit-button" onClick={submitAnswer} disabled={selected === null}>Confirmar resposta <span>→</span></button>
              ) : (
                <button className="primary-button submit-button" onClick={nextQuestion}>{current === questions.length - 1 ? "Ver resultado" : "Próxima questão"} <span>→</span></button>
              )}
            </div>
            <p className="answered-note">{answeredCount} de 20 questões respondidas</p>
          </section>
        )}

        {screen === "result" && (
          <section className="result-card">
            <div className={`result-icon ${passed ? "passed" : "failed"}`}>{passed ? "✓" : "↻"}</div>
            <p className="eyebrow green-text">DESAFIO CONCLUÍDO</p>
            <h2>{passed ? "Parabéns! Você foi aprovado!" : "Continue praticando!"}</h2>
            <p className="intro">{passed ? "Você alcançou a pontuação mínima. Excelente trabalho!" : "Você ainda não atingiu a pontuação mínima, mas pode tentar novamente."}</p>
            <div className="score-circle"><strong>{score}<small>/20</small></strong><span>pontos</span></div>
            <div className="result-stats">
              <div><strong>{score}</strong><span>Acertos</span></div>
              <div><strong>{20 - score}</strong><span>Erros</span></div>
              <div><strong>{Math.round((score / 20) * 100)}%</strong><span>Aproveitamento</span></div>
            </div>
            <div className={`approval-line ${passed ? "approval" : "rejection"}`}>
              {passed ? "✓ APROVADO — mínimo de 14 pontos atingido" : "✕ NÃO APROVADO — mínimo de 14 pontos"}
            </div>
            <button className="primary-button start-button" onClick={startQuiz}>Jogar novamente <span>↻</span></button>
          </section>
        )}
        <footer className="site-footer"><span>CODEQUIZ</span> • Aprender, praticar e evoluir.</footer>
      </div>
    </main>
  );
}
