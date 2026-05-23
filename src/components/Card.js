import React from 'react';


export default function Card({id, image, title, text, precio, url}) {
    return (
        <div className="card text-center bg-dark">
        <div className="card-body text-light" >
        <img src={image} className="imgStyle" alt='' />
        <h4 className="card-title">{title}</h4>
                <p className="card-text text-secondary">{text}</p>
                <p className="card-text text-secondary">Precio: ${precio} pejeCoins</p>
        <a href={url} target="_blank" noreferrer rel="noreferrer" className='btn btn-outline-secondary rounded-pill'>Ir al Sitio Web</a>
        </div>
        </div>
    )
}