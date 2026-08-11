import React from 'react'
// Made as to seggregate everything related to card in this file itself (Html+Css+JS) so we can use this as many times as we want 
function Card(props) {
    console.log("props", props); //gives us object (empty by default)
  return (
    <div className="mt-8 w-80 rounded-xl overflow-hidden bg-black shadow-lg">
      <img
  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800"
  alt="Profile"
  className="w-full h-64 object-cover rounded-t-xl"
/>
      <div className="p-5">
        <h2 className="text-white text-2xl font-bold">
          Bored Ape
        </h2>

        <p className="text-gray-400 mt-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>

        <button className="w-full mt-5 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg">
          Click Me
        </button>
      </div>
    </div>
  )
}
export default Card