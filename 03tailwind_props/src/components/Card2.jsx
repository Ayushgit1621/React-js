import React from "react";
function Card2({username,btnText="Visit me"})// simply write username no need to be props.username here a value is passed so that if not value for btnText then Visit me will be displayed
{
    console.log(username);
   return (
    <div className=" mt-8 w-80 flex flex-col rounded-xl bg-black min-h-[19rem] ">
      <div>
        <img
          src="https://cdn.vox-cdn.com/thumbor/ZkmdkuJUTLgJh96_FWQ5zweGGxo=/1400x1400/filters:format(jpeg)/cdn.vox-cdn.com/uploads/chorus_asset/file/23084330/bored_ape_nft_accidental_.jpg"
          alt="test"
          className="object-cover object-center rounded-t-xl"
        />
      </div>
      <div className="flex flex-col py-3 px-3 pb-10">
        <div className="flex justify-between ">
          <h1 className="text-2xl font-bold text-white ">{username}</h1>
          <h1 text-xl font-bold  text-white >Price</h1>
        
          <button className="w-full mt-5 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg">
          {btnText}
        </button>
        </div>
        <div className="flex  justify-between">
          <p>#345</p>
          <p>0.01</p>
        </div>
      </div>
    </div>
  )
}

export default Card2;