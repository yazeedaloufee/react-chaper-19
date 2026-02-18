import { useEffect, useState } from "react";
import MealItem from "./MealItem";
import useHttp from "../hooks/useHttp";
import Error from "./Error";

const requestObject = {};
export default function Meals() {

    const{data: loadedMeals, isLoading, error} = useHttp("http://localhost:3000/meals",requestObject,[]);
    
    if(isLoading) {
        return(<p className="center">getting meals...</p>)
    }
    if(error) {
        return <Error title="Failed to fetch meals" message={error} ></Error>
    }
    return (
        <ul id='meals'> {
            loadedMeals.map(meal => {
                return <MealItem key={meal.id} meal={meal}/>
            })
        }</ul>
    )
}