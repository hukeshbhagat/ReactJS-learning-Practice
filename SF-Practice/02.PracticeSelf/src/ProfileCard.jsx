function ProfileCard({name,role,experience,location}) {
    return(
        <>
        <h2>{name}</h2>
        <p>{role}</p>
        <p>{experience}</p>
        <p>{location}</p>
        </>
    )
}

export default ProfileCard