function Cards({ pic, title, desc }) {
    return (
        <div className="card">
            <img src={pic} alt={title} />
            <h2>{title}</h2>
            <p>{desc}</p>
        </div>
    );
}

export default Cards;