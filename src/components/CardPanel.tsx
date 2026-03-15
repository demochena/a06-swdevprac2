'use client'
import Card from '@/components/Card'
import { useReducer } from 'react'

export default function CardPanel(){
    const ratingReducer = (
    ratingMap:Map<string,number>,
    action:{type:string,venue:string,value?:number}
)=>{
    const newMap = new Map(ratingMap)

    switch(action.type){

        case "rate":
            if(action.value!==undefined){
                newMap.set(action.venue,action.value)
            }
            return newMap

        case "remove":
            newMap.delete(action.venue)
            return newMap

        default:
            return ratingMap
    }
}

const [ratingMap,dispatch] = useReducer(ratingReducer,new Map<string,number>())

    return (
        <div>
            <div style={{  margin:"20px",
                display:"flex",
                flexDirection:"row",
                flexWrap:"wrap",
                justifyContent:"center",
                gap:"30px",
                padding:"10px"
            }}>
                <Card venueName='The Grand Table' imgSrc='/img/grandtable.jpg' onRating={(v,r)=>dispatch({type:"rate",venue:v,value:r||0})}/>
                <Card venueName='The Bloom Pavilion' imgSrc='/img/bloom.jpg' onRating={(v,r)=>dispatch({type:"rate",venue:v,value:r||0})}/>
                <Card venueName='Spark Space' imgSrc='/img/sparkspace.jpg' onRating={(v,r)=>dispatch({type:"rate",venue:v,value:r||0})}/>
            </div>
            <div className="w-full text-xl font-medium text-black">Venue List with Ratings : {ratingMap.size}</div>
            { Array.from(ratingMap.entries()).map(([venue,rating])=><div
                key={venue}
                data-testid={venue}
                onClick={()=>dispatch({type:"remove",venue:venue})}
                style={{cursor:"pointer"}}
                >

                {venue} : {rating}

                </div>)}
        </div>
    )
}