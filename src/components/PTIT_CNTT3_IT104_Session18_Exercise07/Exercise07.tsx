import React, { useReducer } from 'react'

type Job = {
    id: number,
    name: string,
}

export default function Exercise07() {
    const initialState = {
        jobs: [],
        taskName: ""
    }

    const todoReducer = (state: any, action: any) => {
        if (action.type === "SET_INPUT") {
            return { jobs: [...state.jobs, action.payload] }
        }
        return state;
    }

    const [state, dispatch] = useReducer(todoReducer, initialState);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        state.taskName = e.target.value;
    }

    const addTodo = () => {
        let newJob = {
            id: state.jobs.length + 1,
            name: state.taskName,
        }
        dispatch({ type: "SET_INPUT", payload: newJob });

        const updatedJobs = [...state.jobs, newJob];
        localStorage.setItem("jobs", JSON.stringify(updatedJobs));
    }

    const jobsLocal = JSON.parse(localStorage.getItem("jobs") || "[]");

    return (
        <div>
            <input type="text" onChange={handleChange} />
            <button onClick={addTodo}>Thêm</button>
            <h1>Danh sách công việc</h1>
            {
                jobsLocal.map((item: Job, index: number) => {
                    return (
                        <li key={index}>
                            {item.name}
                            <button>Xóa</button>
                        </li>
                    )

                })
            }
        </div>
    )
}
