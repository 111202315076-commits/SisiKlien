import React from "react";

function Card(props) {
  const { title, desc, link } = props;

  return (
    <>
      <div className="h-full flex flex-col">
        <div className="flex justify-between items-center mb-4 text-gray-02">
          <div className="text-2xl">{title}</div>
          {link && <div className="text-xs">View All</div>}
        </div>
        <div className="flex-1 bg-white rounded-lg px-6 py-5 shadow-xl">
          {desc}
        </div>
      </div>
    </>
  );
}

export default Card;