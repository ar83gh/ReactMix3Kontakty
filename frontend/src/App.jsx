import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'


function App() {

  const [daneZBazy, setDaneZBazy] = useState([]);

  const pobierz = async () => {

    ///////////////// BACKEND GET /////////////////
    try{

      const res = await fetch("http://localhost:3000/zbazy");
      const data = await res.json();

      setDaneZBazy(data)

    }catch(err){
      console.log(err)
    }
    //////////////////////////////////////////////

  }

  return (
    <>
      <div className="container m-3">
        <div><button onClick={pobierz} className="btn btn-warning">Pobierz dane z MySQL</button></div>
      </div>

      <div>
              <table className="table table-bordered table-secondary" style={{width: '700px'}}>
                <thead>
                <tr>
                  <th>Nr</th><th>Imie</th><th>Nazwisko</th><th>Telefon</th><th>Miasto</th>
                </tr>
                </thead>
                <tbody>
                {
                  daneZBazy.map(kontakt => (
                <tr key={kontakt.id}>
                  <td>{kontakt.id}</td>
                  <td>{kontakt.imie}</td>
                  <td>{kontakt.nazwisko}</td>
                  <td>{kontakt.phone}</td>
                  <td>{kontakt.city}</td>
                </tr>
                ))
                }
                </tbody>
              </table>
      </div>

    </>
  )
}

export default App