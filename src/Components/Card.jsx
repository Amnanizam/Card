import React from 'react'

const Card = ({title,description,image}) => {

    const cardStyle={
         border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "16px",
    backgroundColor:"grey",
    width: "250px",
    textAlign: "center",
    boxShadow: "0 2px 8px rgba(171, 18, 18, 0.1)",

    }
    const imageStyle={
         width: "100%",
    borderRadius: "8px",
    marginBottom: "12px",
    }
  return (
    <div
      style={cardStyle}>
      <img src={image} alt={title} style={imageStyle} />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}

export default Card
