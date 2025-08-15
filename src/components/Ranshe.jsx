import React from "react";
import RansheCard from "./RansheCard";
function Ranshe() {
  return (
    <div className="ranshe">
      <div className="container">
        <div className="d-flex justify-content-between">
          <h3 className="fw-bold mb-4">Покупали раньше</h3>
          <button className="btn border-0 ">Все новинки</button>
        </div>
        <div className="row gy-3">
          <RansheCard rasm="./img/ranshe.png"    />
          <RansheCard rasm="./img/aksiya3.png"   />
          <RansheCard rasm="./img/fit.png" />
          <RansheCard rasm="./img/aksiya2.png"   />
        </div>
      </div>
    </div>
  );
}

export default Ranshe;
