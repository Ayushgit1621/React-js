import React from 'react'

function Card(props) {
    console.log("props",props);
  return (
    <div className="mt-8 w-96 rounded-xl overflow-hidden bg-black">
        <img
          src="https://cdn.vox-cdn.com/thumbor/ZkmdkuJUTLgJh96_FWQ5zweGGxo=/1400x1400/filters:format(jpeg)/cdn.vox-cdn.com/uploads/chorus_asset/file/23084330/bored_ape_nft_accidental_.jpg"
          alt="test"
          className="object-cover object-center rounded-t-xl"
        />

        <div className="p-5">
          <h2 className="text-white text-2xl font-bold">Bored Ape</h2>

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