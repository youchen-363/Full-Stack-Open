const Country = ({name, capital, area, languages, flagImage, flagName}) => {
    return (
      <div>
        <h1>{name}</h1>
        <p>
          Capital {capital} <br/>
          Area {area}
        </p>
        <h2>Languages</h2>
        <ul>
          {Object.values(languages).map((l, idx) => 
            <li key={idx}>{l}</li>
          )}
        </ul>
        <img src={flagImage} alt={flagName}></img>
      </div>
    )
}

export default Country