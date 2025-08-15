import React from 'react'

function ProdlojeniyaCard({ rasm,text, text2 }) {
  return (
    <div className="col-xl-6 col-12">
    <div className="d-sm-flex justify-content-between align-items-center div">
      <div>
        <h3 className="fw-bold">{text}</h3>
        <p>{text2}</p>
      </div>
      <img
        className="img-fluid"
        src={rasm}
        alt=""
      />
    </div>
  </div>
  )
}

export default ProdlojeniyaCard
