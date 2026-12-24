import { useState } from 'react'
import { useEffect } from 'react'
import api from '../services/API'
import Button from '../componets/Button'
import TopBackground from '../componets/TopBackgroud'
import Trash from '../assets/trash.svg'
import {
    AvatarUser,
    CardUsers,
    Container,
    ContainerUsers,
    Title,
    TrashIncon,
} from './styles'
import {  useNavigate } from 'react-router-dom'

function ListUsers() {


    const [users, SetUsers] = useState([])
    const navigate= useNavigate()

    useEffect(() => {
        async function getUsers() {
            const { data } = await api.get('/usuarios')

            SetUsers(data)
        }

        getUsers()

    }, [])

async function deleteUsers(id){

await api.delete(`/usuarios/${id} `)

const upadatedUsers= users.filter(user => user.id !==id)

SetUsers(upadatedUsers)
}



    return (


        <Container>

            <TopBackground />
            <Title>Lista de Usuários</Title>
            <ContainerUsers>

                {users.map((user) => (
                    <CardUsers key={user.id}>
                        <AvatarUser src={'https://via.placeholder.com/avatar/default.png'}/>
                        <div>

                            <h3>{user.name}</h3>
                            <p>{user.age}</p>
                            <p>{user.email}</p>



                        </div>
                        <TrashIncon src={Trash} alt="incone-lixo" onClick={() => deleteUsers(user.id)} />
                    </CardUsers>
                ))}
            </ContainerUsers>


            <Button type="button" onClick ={() => navigate('/')}>Voltar</Button>



        </ Container>



    )


}


export default ListUsers