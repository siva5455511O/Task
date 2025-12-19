import "./App.css";

function App() {
  return (
    <div className="container">
      <h2 className="title">COIL MANUFACTURING PROCESS</h2>

      <div className="board">

        {/* 🔴 SVG RED LINE */}
        <svg viewBox="0 0 1000 800" className="flow-line">
          <defs>
            <marker
              id="arrow"
              markerWidth="10"
              markerHeight="10"
              refX="5"
              refY="5"
              orient="auto"
            >
              <path d="M0,0 L10,5 L0,10 Z" fill="red" />
            </marker>
          </defs>

          <path
            d="
              M 170 230
              L 830 230
              L 830 380
              L 170 380
              L 170 530
              L 830 530
            "
            fill="none"
            stroke="red"
            strokeWidth="4"
            markerEnd="url(#arrow)"
          />
        </svg>

        {/* HEADER */}
        <div className="row header">
          <div>INPUT</div>
          <div>PROCESS</div>
          <div>OUTPUT</div>
        </div>

        {/* ROW 1 */}
        <div className="row flow-row">
          <Box img="/images/input1.png" text="Copper Wire" />
          <Box img="/images/process1.png" text="Winding Machine" />
          <Box img="/images/output1.png" text="Wound Coil" />
        </div>

        {/* ROW 2 */}
        <div className="row flow-row">
          <Box img="/images/input2.png" text="Terminal" />
          <Box img="/images/process2.png" text="Welding Machine" />
          <Box img="/images/output2.png" text="Welded Coil" />
        </div>

        {/* ROW 3 */}
        <div className="row flow-row">
          <Box img="/images/input3.png" text="Testing" />
          <Box img="/images/process3.png" text="Inspection" />
          <Box img="/images/output3.png" text="Packed Coil" />
        </div>

      </div>
    </div>
  );
}

function Box({ img, text }) {
  return (
    <div className="box">
      <img src={img} alt={text} />
      <p>{text}</p>
    </div>
  );
}

export default App;
