import React, { memo } from "react";

const Child = memo(() => {
  console.log("child1 rere");
  return <div>hii child1</div>;
}, []);

export default Child;
