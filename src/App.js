import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>나의 첫 리액트 앱</h1>

        <p>오픈소스 스튜디오 React 실습</p>

        <button
          onClick={() => alert("React 공부 화이팅!")}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          클릭해보세요
        </button>
      </header>
    </div>
  );
}

export default App;