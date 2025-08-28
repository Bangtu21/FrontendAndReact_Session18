import React, { useReducer } from 'react'

export default function Increase() {
    const countIncrease={
        count: 0,
    }

    const countReducer=(state:any, action:any)=>{
        if(action.type==="Increase"){
            return {count: state.count + 1}
        }
        return state;
    }

    const [state, dispatch] = useReducer(countReducer, countIncrease)

    const Increase=()=>{
        dispatch({type:"Increase"})
    }

    return (
        <div>
            <p>{state.count}</p>
            <button onClick={Increase}>Increase</button>
        </div>
    )
}
