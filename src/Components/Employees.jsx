import React from 'react'

const employees =[
    {id:1,name:"Arun"},
    {id:2,name:"priya"},
    {id:3,name:"Rahul"},
]
function Employees() {
  return (
    <div>
        <h1>Employee directory</h1>
        <u1>
            {employees.map((employee)=>(
                <li key={employee.id}>Id: {employee.id} Name: {employee.name}</li>
            ))}
        </u1>
      
    </div>
  )
}

export default Employees

