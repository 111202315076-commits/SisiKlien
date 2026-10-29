import React, { useState } from 'react'

function UserCard(props) {
    const { title, body, name, email, street, city, ...rest } = props;
    const [clicked, setClicked] = useState(false);

    function handleClick() {
        setClicked(!clicked);
    }

  return (
    <div 
      onClick={handleClick}
      className={`${
        clicked ? "bg-blue-100" : "bg-white"
      } p-6 rounded-lg shadow hover:shadow-md transition-shadow cursor-pointer flex flex-col justify-between`}
    >
      <div>
        {}
        {title && (
          <h2 className="text-lg font-bold text-gray-800 mb-2 leading-snug">
            {title}
          </h2>
        )}
        {body && (
          <p className="text-gray-600 text-sm leading-relaxed">
            {body}
          </p>
        )}

        {}
        {name && <h2 className="text-xl font-semibold text-gray-800 mb-2">{name}</h2>}
        {email && (
          <p className="text-gray-600">
            <span className="font-medium">Email:</span> {email}
          </p>
        )}
        {(street || city) && (
          <p className="text-gray-600">
            <span className="font-medium">Address:</span> {street}, {city}
          </p>
        )}

        {}
        {Object.entries(rest).length > 0 &&
          Object.entries(rest).map(([key, value]) => (
            <p key={key} className="text-gray-600">
              <span className="font-medium capitalize">{key}:</span> {value}
            </p>
          ))}
      </div>
    </div>
  );
}

export default UserCard