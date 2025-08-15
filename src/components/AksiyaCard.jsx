import React from 'react'

function AksiyaCard({ rasm,text,yulduz }) {
  return (
    <div className="col-xl-3 col-md-4 col-sm-6 col-12 ">
      <div className="blenchik">
        <img className="img-fluid" src={rasm} alt="" />
        <div className=" w-100 d-flex justify-content-between ">
          <div>
            <h4 className="fw-bold">44,50 ₽</h4>
            <p className="text-secondary">С картой</p>
          </div>
          <div>
            <h4>50,50 ₽</h4>
            <p className="text-secondary">Обычная</p>
          </div>
        </div>
        <h5>{text}</h5>
        <img className="img-fluid" src={yulduz} alt="" />
        <button className=" btn w-100 mt-1 px-5 py-2 border-success buton text-success">
          В корзину
        </button>
      </div>
    </div>
  )
}

export default AksiyaCard
