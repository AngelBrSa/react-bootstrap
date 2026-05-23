import React from 'react';
import Card from './Card.js';
import image1 from '../../src/img/001.png';
import image4 from '../../src/img/004.png';
import image7 from '../../src/img/007.png';


const cards = [
    {
        id: 1,
        image: image1,
        title: 'Bulbasaur N.º 0001',
        text: 'Tras nacer, crece alimentándose durante un tiempo de los nutrientes que contiene el bulbo de su lomo.',
        url: 'https://www.pokemon.com/el/pokedex/bulbasaur',
        precio: '1001'
    },
    {
        id: 4,
        image: image4,
        title: 'Charmander N.º 0004',
        text: 'La llama de su cola indica su fuerza vital. Si está débil, la llama arderá más tenue.',
        url: 'https://www.pokemon.com/el/pokedex/charmander',
        precio: '1004'
    },
    {
        id: 7,
        image: image7,
        title: 'Squirtle N.º 0007',
        text: 'Tras nacer, se le hincha el lomo y se le forma un caparazón. Escupe poderosa espuma por la boca.',
        url: 'https://www.pokemon.com/el/pokedex/squirtle',
        precio: '1007'
    },
]

export default function Cards() {
    console.log(cards);
    return (
        <div className='container'>
        <div className='row'>
        {
            cards.map(c => (
                <div className='col-md-4' key={cards.id}>
                <Card
                        key={c.id}
                        image={c.image}
                        title={c.title}
                        text={c.text}
                        precio={c.precio}
                        url={c.url}
                />
                </div>
            ))
        }
        </div>
        </div>
    )
}