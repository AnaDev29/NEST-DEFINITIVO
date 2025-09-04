import React, { useEffect,useState } from 'react'
import axios from 'axios'
export default function ListaServices() {
    //estado lista de servicios
    const [services, setServices] = useState([])

    //Llamae a la API de servicios
    useEffect(() => {
        async function fetchData() {
            let resultados = await axios.get("http://localhost:3000/services")
            setServices(resultados.data)
        }
        fetchData()
        //console.log(services)
    }, [])

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            background: 'transparent',
        }}>
            <h1 style={{ color: '#d72660', marginBottom: '1em' }}>ListaServices</h1>
            <table style={{
                borderCollapse: 'collapse',
                minWidth: '350px',
                background: '#fff0f6',
                borderRadius: '1em',
                boxShadow: '0 2px 8px #ffb6d555',
                overflow: 'hidden',
            }}>
                <thead>
                    <tr style={{ background: '#ffb6d5' }}>
                        <th style={{ padding: '0.75em 1.5em', color: '#d72660', fontWeight: 'bold', fontSize: '1.1em' }}>Id</th>
                        <th style={{ padding: '0.75em 1.5em', color: '#d72660', fontWeight: 'bold', fontSize: '1.1em' }}>Nombre</th>
                    </tr>
                </thead>
                <tbody>
                    {services.map((service, idx) => (
                        <tr key={service.id} style={{ background: idx % 2 === 0 ? '#ffe4f0' : '#fff0f6' }}>
                            <td style={{ padding: '0.7em 1.5em', textAlign: 'center', color: '#d72660' }}>{service.id}</td>
                            <td style={{ padding: '0.7em 1.5em', textAlign: 'center', color: '#d72660' }}>{service.name}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

