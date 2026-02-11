import Header from "../Nav";

export default function app() {
  return (
    <div>
      <Header></Header>
      <div className="hero-section">
        <div className="background-img">
          <img src="#" alt="#" />
        </div>
        <div>
          <h1>Plant Identifier by Picture</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut,
            maxime!
          </p>
          <div>
            <input type="text" placeholder={`Find a plant by name`} />
            <button>Identify a Plant</button>
          </div>
        </div>
      </div>
    </div>
  );
}
