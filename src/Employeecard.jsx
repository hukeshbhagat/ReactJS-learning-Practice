function Employeecard({name,position,salary,department}) {
    return(
    <>
    <h2>{name}</h2>
    <h3>{position}</h3>
    <p>{salary}</p>
    <p>{department}</p>
    </>
    )
}

export default Employeecard