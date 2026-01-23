import Link from 'next/link';
import React from 'react';

function Room({ room }) {
  return (
    <article className='room'>
      <div className='img-container'>
        <img src={room?.room_images[0]?.url ? room.room_images[0].url : '/images/jpeg/room-1.jpeg'} alt={room.room_name || 'single room'} />

        <div className='price-top'>
          <h6>{`$ ${room?.room_price}`}</h6>
          <p>per night</p>
        </div>

        <Link className='btn-primary room-link' href={`/rooms/${room?.room_slug}`}>
          Feature
        </Link>
      </div>

      <p className='room-info'>{room?.room_name}</p>
    </article>
  );
}

export default Room;
