import React from "react";
import ProdlojeniyaCard from "./ProdlojeniyaCard";

function Prodlejeniya() {
  return (
    <div className="predlojeniya">
      <div className="container">
        <h2 className="fw-bold mb-5">Специальные предложения</h2>
        <div className="row gy-3">
        <ProdlojeniyaCard rasm="./img/Карта лояльности-10 1.png" text="Оформите карту «Северяночка»" text2="И получайте бонусы при покупке в магазинах и на сайте"/>
        <ProdlojeniyaCard rasm="./img/korzinka.png" text=" Покупайте акционные товары" text2="И получайте вдвое больше бонусов"/>
       
        </div>
      </div>
    </div>
  );
}

export default Prodlejeniya;
