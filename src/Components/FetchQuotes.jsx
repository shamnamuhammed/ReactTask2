// import React,{useState,useEffect} from 'react'

// function FetchQuotes() {
//     const [quotes,setQuotes]=useState([])
//     useEffect(()=>{
//         fetch("https://dummyjson.com/quotes")
//         .then((response)=>response.json())
//         .then((data)=>{
//             setQuotes(data.quotes.slice(0,10))
//         })
//         .catch((err)=>
//             console.log("error fetching quotes :", err)
//         )
//     },[])
//   return (
//     <div>
//         <h3>FetchQuotes</h3>
//         {quotes.map((quote)=>(
//             <h2 key ={quote.id}>{quote.quote}</h2>
//             ))}
        
//     </div>
//   )
// }

// export default FetchQuotes




import React,{useState,useEffect} from 'react'

function FetchQuotes() {
    const [quotes,setQuotes]=useState([])
    useEffect(()=>{
        fetch("https://dummyjson.com/quotes")
        .then((response)=>response.json())
        .then((data)=>{
            const Random=data.quotes.sort(()=>0.5-Math.random())
            setQuotes(Random.slice(0,10))
        })
        .catch((error)=>
            console.log("Error Fetching Quotes:",error)
        )

    },[])
  return (
    <div>
        <h1>Fetch Quotes</h1>
        {quotes.map((quote)=>(
            <h4 key={quote.id}>{quote.quote}</h4>
        ))}
    </div>
  )
}

export default FetchQuotes