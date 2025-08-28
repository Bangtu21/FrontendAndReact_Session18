import React, { useReducer } from 'react'

export default function InputRadio() {
    const initialState = {
        value: "",
    }

    const checkGender = (state: any, action: any) => {
        if (action.type === "SETRADIO") {
            return { value: action.payload }
        }
        return state
    }

    const [state, dispatch] = useReducer(checkGender, initialState);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch({ type: "SETRADIO", payload: e.target.value })
    }



    return (
        <div>
            <input type="radio" name="tickGender" value="Nam" onChange={handleChange} />Nam
            <br />
            <input type="radio" name="tickGender" value="Nữ" onChange={handleChange} />Nữ
            <br />
            <input type="radio" name="tickGender" value="Khác" onChange={handleChange} />Khác
            <br />
            <p>Selected Gender: {state.value}</p>
        </div>
    )
}
