import React from "react";
import StatiCard from "./StatiCard";
function Stati() {
  return (
    <div className="stati">
      <div className="container">
        <div className="d-flex justify-content-between">
          <h3 className="fw-bold mb-4">Статьи</h3>
          <button className="btn border-0 ">Все новинки</button>
        </div>
        <div className="row gy-3">
          <StatiCard rasm="./img/odam.png" text="Режим использования масок и перчаток на территории магазинов" text2="Подробная информация о режимах использования масок и перчаток на территории магазинов ЛЕНТА. Информация обновляется каждый будний день." />
          <StatiCard rasm="./img/gul.png" text="Весеннее настроение для каждой" text2="8 Марта – это не просто Международный женский день, это ещё день тюльпанов, приятных сюрпризов и праздничных тёплых пожеланий." />
          <StatiCard rasm="./img/meva.png" text="ЗОЖ или ФАСТФУД. А вы на чьей стороне? Голосуем!" text2="Голосуйте за любимые категории, выбирайте категорию-победителя в мобильном приложении и получайте кешбэк 10% баллами в апреле!" />
        </div>
      </div>
    </div>
  );
}

export default Stati;
