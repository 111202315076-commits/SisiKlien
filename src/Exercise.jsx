import React from 'react'
import UserCard from './UserCard.jsx'

function Exercise() {
  return (
    <>
        <div className="min-h-screen bg-gray-100 p-6">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-700">
            User Cards
        </h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <UserCard 
                name="Nisrina"
                email="nisrina@gmail.com"
                street="Jl. Imam Bonjol"
                city="Semarang"
            />

            <UserCard 
                name="Zulfa"
                email="zulfa@gmail.com"
                street="Jl. Indraprasta"
                city="Ungaran"
            />

            <UserCard 
                name="Rizqiyani"
                email="rizqiyani@gmail.com"
                street="Jl. Pemuda"
                city="Pemalang"
            />
        </div>
        </div>
    </>
  );
}

export default Exercise
