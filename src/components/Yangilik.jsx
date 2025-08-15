import React from "react";
import YangilikCard from "./YangilikCard";

function Yangilik() {
  return (
    <div className="yangilik mt-5">
      <div className="container">
        <div className="d-flex justify-content-between">
          <h3 className="fw-bold mb-4">Новинки</h3>
          <button className="btn border-0 ">Все новинки</button>
        </div>
        <div className="row gy-3">
          <YangilikCard rasm="./img/fit.png    " price="Г/Ц Блинчики с мясом вес, Россия" yulduz="./img/rating.png" />
          <YangilikCard rasm="./img/aksiya3.png" price="Молоко ПРОСТОКВАШИНО паст. питьевое цельное отборное..." yulduz="./img/5yulduz.png" />
          <YangilikCard rasm="./img/aksiya4.png" price="Колбаса сырокопченая МЯСНАЯ ИСТОРИЯ Сальчичон и Тоскан..." yulduz="./img/rating.png" />
          <YangilikCard rasm="./img/aksiya2.png" price="Сосиски вареные МЯСНАЯ ИСТОРИЯ Молочные и С сыро..." yulduz="./img/rating.png" />
        </div>
      </div>
    </div>
  );
}

export default Yangilik;
