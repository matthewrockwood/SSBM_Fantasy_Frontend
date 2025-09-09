import {useState, useEffect} from "react";
export default function Home(){

const URL = "http://localhost:8080/player?seed=2";
const [temp, setTemp] = useState(null);
useEffect(() => {
    const fetchData = async () => {
        const result = await fetch(URL)
        result.json().then(json => {
            console.log(json)
            setTemp(json)
        })
    }
    fetchData();
}, [] )




    return(
        <div>
      <h1>This is the home page</h1>
      {/* Render data safely */}
      {temp ? (
        <pre>{JSON.stringify(temp, null, 2)}</pre>
      ) : (
        <p>Loading...</p>
      )}
    </div>
    )
}