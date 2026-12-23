import React, { useEffect, useState } from 'react'

export default function 
() {

    const [employeeCount, setEmployeeCount] = useState(0);

    useEffect(()=>{
        document.title = `EmployeeCount : $(employeeCount)`;
        console.log("Employee Count Updated");
    }, []);

  return (
    <div>
        <h2>Total Employee: {employeeCount}</h2>
        <button onClick={() => }></button>
    </div>
  )
}
