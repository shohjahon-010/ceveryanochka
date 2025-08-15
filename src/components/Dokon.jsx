import React from "react";

function Dokon() {
  return (
    <div className="dokon">
      <div className="container">
        <h2 className="fw-bold mb-5">Наши магазины</h2>
        <div className="d-flex gap-3 mb-3 flex-wrap">
          <button className="btn border-0 p-2 button">п.Щельяюр</button>
          <button className="btn border-0 p-2 button">д.Вертеп</button>
          <button className="btn border-0 p-2 button">с.Краснобор</button>
          <button className="btn border-0 p-2 button">д.Диюр</button>
        </div>
        <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3778.3315111358847!2d54.82914549474472!3d63.86223273737566!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4475b8cd9d17ae4b%3A0x102a3a583f194c0!2sKomi%20Republic%2C%20Russia!5e0!3m2!1sen!2s!4v1755082183421!5m2!1sen!2s" width="100%" height="450" ></iframe>
      </div>
    </div>
  );
}

export default Dokon;
