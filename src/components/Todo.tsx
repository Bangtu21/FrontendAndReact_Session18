// import React from 'react'

import { useReducer } from "react";

type Job = {
    id: number,
    name: string,
    complete: boolean,
}

export default function Todo() {
    //khởi tạo state
    const initialJob = {
        jobs: [
            {
                id: 1,
                name: "html",
                complete: true,
            },
            {
                id: 2,
                name: "css",
                complete: false,
            },
        ],
        taskName: ""
    }

    //Tạo hàm reduce
    const todoReducer = (state: any, action: any) => {

        switch (action.type) {
            case "ADD":
                return {jobs:[...state.jobs,action.payload]}

            case "DELETE":
            //xóa công việc
                return {jobs:state.jobs.filter((item:Job)=>item.id!=action.payload)}
            default:
                return state;
        }

    }

    const [state, dispatch] = useReducer(todoReducer, initialJob);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        //tên công việc người dùng nhập
        state.taskName = e.target.value;

    };

    const addTodo = () => {
        //Tạo công việc mới
        let newJob = {
            id: state.jobs.length + 1,
            name: state.taskName,
            complete: false,
        }
        dispatch({ type: "ADD", payload: newJob })
    }

    const deleteJob = (id: number) => {
        dispatch({ type: "DELETE", payload: id });
    }

    return (
        <div>
            <h1>Ứng dụng Todo</h1>
            <input type="text" placeholder='Nhập tên công việc' onChange={handleChange} />
            <button onClick={addTodo}>Thêm công việc</button>
            <h2>Danh sách công việc</h2>
            {
                state.jobs.map((item: Job, index: number) => {
                    return (
                        <li key={index}>
                            {item.name}
                            <button>Sửa</button>
                            <button onClick={()=>deleteJob(item.id)}>Xóa</button>
                        </li>
                    )

                })
            }
        </div>
    )
}
