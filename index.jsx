import { useEffect, useState } from "react";
import "./style.css"

const NewComponent = ({name, age}) => { 

    const [data, setData] = useState(undefined)

    const cb = () => {
        console.log("new Component mounted --->>>>>")
        const getData = async () => {
            try {
                const data = await fetch("https://dummyjson.com/products")
                const jsonData = await data.json()

                console.log("data --->>>>", jsonData)
                setData(jsonData)
            }catch(e) {
                console.log("data unable to fetch -->>>")
            }
        }
        getData()
        // apicall

        return () => {
            console.log("new component unmounted --->>>>")
        }
    }

    useEffect(cb, [])

    return (
        <>
            <h1 id="newComponentTitle">New Component File {name} and age is {age}</h1>
            <h2>{data?.products[10].title}</h2>
            <img src={data?.products[10].thumbnail}/>
            <h2>{data?.products[13].title}</h2>
            <img src={data?.products[13].thumbnail}/>
        </>
    )
}

export default NewComponent;

// functions that explicitly return JSX elements/components/tags
// are called components

// Component -> Life Cycle Methods -> mount, unmount, update
// 