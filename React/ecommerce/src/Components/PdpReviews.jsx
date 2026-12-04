import React, { useState } from "react";
import ChevronDown from "../Icons/ChevronDown";
import ChevronUp from "../Icons/ChevronUp";

// [
//     {
//         "rating": 4,
//         "comment": "Highly recommended!",
//         "date": "2025-04-30T09:41:02.053Z",
//         "reviewerName": "Luke Cooper",
//         "reviewerEmail": "luke.cooper@x.dummyjson.com"
//     },
//     {
//         "rating": 3,
//         "comment": "Poor quality!",
//         "date": "2025-04-30T09:41:02.053Z",
//         "reviewerName": "Caleb Perkins",
//         "reviewerEmail": "caleb.perkins@x.dummyjson.com"
//     },

// ]

const PdpReviews = ({ data }) => {
  //   console.log(data);
  const [index, setIndex] = useState(null);
  return (
    <div>
      <h1> Product Reviews </h1>
      {data.map(function (reviewObj, idx) {
        return (
          <div key={reviewObj.reviewerEmail}>
            <div
              onClick={() => {
                setIndex(index == idx ? null : idx);
              }}
              className="flex justify-between  border-2 border-blue-200  "
            >
              <p>
                {reviewObj.reviewerName}, {reviewObj.rating}
              </p>
              {index == idx ? <ChevronUp /> : <ChevronDown />}
            </div>
            {index == idx && <Review data={reviewObj.comment} />}
          </div>
        );
      })}
    </div>
  );
};

export default PdpReviews;

const Review = ({ data }) => {
  return (
    <div className="flex justify-between  border-2 border-black">{data}</div>
  );
};
