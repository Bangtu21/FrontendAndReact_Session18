import React, { useReducer } from 'react'

export default function InputText() {
    const inputElement = {
        value: "",
    }

    const inputReducer = (state: any, action: any) => {
        if (action.type === "SETVALUE") {
            return { value: action.payload };
        }
        return state;
    };

    const [state, dispatch] = useReducer(inputReducer, inputElement);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch({type:"SETVALUE", payload:e.target.value})
    }

    return (
        <div>
            <p><b>{state.value}</b></p>
            <input type="text" onChange={handleChange} />
        </div>
    )
}
