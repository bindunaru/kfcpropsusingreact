import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";//we import and export and following pascal casing
console.log(React);
console.log(ReactDOM);
let root=ReactDOM.createRoot(document.getElementById("root"));
root.render(<>
   
    <App></App>
</>)
