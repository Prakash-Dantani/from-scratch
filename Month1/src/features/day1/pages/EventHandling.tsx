import { useState } from "react";

const EventHandling = () => {
  const [like, setLike] = useState(0);
  function likeButonEventHandle() {
    console.log("event called");
    setLike(like + 1);
  }
  return (
    <>
      <button type="button" id="like_button" onClick={likeButonEventHandle}>
        Like Button
      </button>
    </>
  );
};

export default EventHandling;
