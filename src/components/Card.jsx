import React from "react";
import { Bookmark } from "lucide-react";

const Card = (props) => {
  console.log(props.company);

  return (
    <div className="card flex flex-col justify-between h-96 w-72 bg-white rounded-3xl ">
      <div className="top flex items-center justify-between p-4">
        <img
          className="h-10 w-10 rounded-full object-fit"
          src={props.brandLogo}
          alt=""
        />
        <button className="flex border border-gray-300 px-1.5 py-0.5 rounded-lg text-gray-500">
          Save
          <Bookmark />
        </button>
      </div>
      <div className="center p-4">
        <h3 className="text-lg ">
          {props.company}
          <span className="text-gray-600 text-xs ml-3">{props.datePosted}</span>
        </h3>
        <h2 className="text-xl font-bold">{props.post}</h2>
        <div className="flex gap-2 mt-2">
          <h4 className="bg-gray-200 py-0.5 px-2 rounded-lg">{props.tag1}</h4>
          <h4 className="bg-gray-200 py-0.5 px-2 rounded-lg">{props.tag2}</h4>
        </div>
      </div>
      <div className="bottom flex items-center justify-between p-4 ">
        <div>
          <h3 className="text-xl">{props.pay}</h3>
          <h3 className="text-gray-700">{props.location}</h3>
        </div>
        <button className="bg-black py-1 px-2 rounded-lg text-white">
          Apply Now
        </button>
      </div>
    </div>
  );
};

export default Card;
