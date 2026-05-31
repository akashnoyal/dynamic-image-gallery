import dogs from "./data";

function Gallery() {
  return (
    <div className="gallery">
      {dogs.map((dog) => (
        <div className="card" key={dog.id}>
          <img src={dog.image} alt={dog.title} />
          <h3>{dog.title}</h3>
        </div>
      ))}
    </div>
  );
}

export default Gallery;