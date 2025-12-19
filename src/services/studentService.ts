import type { Student } from "../types/Student";
import { API_URL } from "./api";

export async function createStudent(data:Student){
    try {
        const response = await fetch(`${API_URL}/estudante`, {
            method:"POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
        return response.json()
    } catch (error) {
     console.log("error:::", error)   
    }    
}

export async function getStudents(){
    try {
        const response = await fetch(`${API_URL}/estudante`)
        return response.json()
    } catch (error) {
        console.log("error:::", error) 
    }
}