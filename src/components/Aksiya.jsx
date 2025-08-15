import React from "react";
import AksiyaCard from "./AksiyaCard";

function Aksiya() {
  return (
    <div className="aksiya mt-5">
      <div className="container">
        <div className="d-flex justify-content-between">
          <h3 className="fw-bold mb-4">Акции</h3>
          <button className="btn border-0 ">Все новинки</button>
        </div>
    <div className="row gy-3">
          <AksiyaCard rasm="./img/aksiya1.png"         text="Г/Ц Блинчики с мясом вес, Россия" yulduz="rating.png"  />
          <AksiyaCard rasm="./img/aksiya2.png" text="Молоко ПРОСТОКВАШИНО паст. питьевое цельное отборное..." yulduz="3yulduz.png" />
          <AksiyaCard rasm="./img/aksiya3.png" text="Колбаса сырокопченая МЯСНАЯ ИСТОРИЯ Сальчичон и Тоскан..." yulduz="5yulduz.png" />
          <AksiyaCard rasm="./img/aksiya4.png" text="Сосиски вареные МЯСНАЯ ИСТОРИЯ Молочные и С сыро..." yulduz="4yarimyulduz.png" />
    </div>
      </div>
    </div>
  );
}

export default Aksiya;
