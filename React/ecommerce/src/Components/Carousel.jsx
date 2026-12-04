import { useState, useEffect, useRef } from "react";
import Image1 from "./../Assets/Image1.webp";
import Image2 from "./../Assets/Image2.webp";
import Image3 from "./../Assets/Image3.webp";
import Image4 from "./../Assets/Image4.webp";
import ChevronRight from "../Icons/ChevronRight";
import ChevronLeft from "../Icons/ChevronLeft";
import { Link } from "react-router-dom";

// Phone -- "vehicle",
// phone -- "smartphones",
// laptop --"laptops",
// skinCare -- "skin-care",

// Path == to={`/category/${slug}`}

const ImageArray = [
  {
    uri: Image1,
    slug: "vehicle",
  },
  {
    uri: Image2,
    slug: "smartphones",
  },
  {
    uri: Image3,
    slug: "laptops",
  },
  {
    uri: Image4,
    slug: "skin-care",
  },
];

const Carousel = () => {
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);

  // let count = 0;

  const handleRight = () => {
    setIndex((preIndex) => {
      if (preIndex == ImageArray.length - 1) {
        return 0;
      } else {
        return preIndex + 1;
      }
    });
    addTimer();
  };

  const handleLeft = () => {
    setIndex((preIndex) => {
      if (preIndex == 0) {
        return ImageArray.length - 1;
      } else {
        return preIndex - 1;
      }
    });
    addTimer();
  };

  const handleMouseEnter = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };
  const handleMouseLeave = () => {
    addTimer();
  };

  const handleIndicatorClick = (idx) => {
    setIndex(() => {
      return idx;
    });
    addTimer();
  };

  function addTimer() {
    // This function is responsible to clear old timer and start a new one
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = setInterval(function () {
      // console.log("Timer is running", count++);
      setIndex((preIndex) => {
        if (preIndex == ImageArray.length - 1) {
          return 0;
        } else {
          return preIndex + 1;
        }
      });
    }, 3000);
  }

  useEffect(function () {
    addTimer();
    // CleanUp function run when the component unmounts
    return () => {
      // console.log("Cleanup function run");
      clearInterval(timerRef.current);
    };
  }, []);

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="h-[60vh] w-screen relative"
    >
      <Link to={`/category/${ImageArray[index].slug}`}>
        <img className="w-full h-full" src={ImageArray[index].uri} alt="" />
      </Link>
      <button
        type="button"
        aria-label="Previous slide"
        onClick={handleLeft}
        className="absolute top-36 bg-white p-2 text-gray-900 dark:bg-gray-900 dark:text-gray-100"
      >
        <ChevronLeft />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={handleRight}
        className="absolute right-0 top-36 bg-white p-2 text-gray-900 dark:bg-gray-900 dark:text-gray-100"
      >
        <ChevronRight />
      </button>
      <div className="bg-black flex  justify-evenly items-center absolute bottom-5 right-[46vw] h-3 w-20  opacity-35 rounded-md">
        {ImageArray.map(function (image, idx) {
          const selected = "h-2 w-2 rounded-xl border-1 border-white bg-white";
          const notSelected = "h-2 w-2 rounded-xl border-1 border-white ";
          return (
            <div
              onClick={() => {
                handleIndicatorClick(idx);
              }}
              key={idx}
              className={idx == index ? selected : notSelected}
            ></div>
          );
        })}
      </div>
    </div>
  );
};

export default Carousel;
