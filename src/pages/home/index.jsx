
import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/API';

import {
  Title,
  Container,
  Form,
  ContainerInputs,
  Input,
  InputLabel
} from "./styles";


import Button from '../../componets/Button';
import TopBackground from '../../componets/TopBackgroud';


function Home() {
  const inputName = useRef()
  const inputAge = useRef()
  const inputEmail = useRef()


  const navigate = useNavigate()

  async function registerNewUser() {

    await api.post('/usuarios', {

      email: inputEmail.current.value,
      age: parseInt(inputAge.current.value),
      name: inputName.current.value

    })

    navigate('/lista-de-usuários')
  }

  return (

    <Container>
      <TopBackground />
      <Form>
        <Title>Cadastrar usuários</Title>
        <ContainerInputs>

          <div>
            <InputLabel>
              Nome<span>*</span>
            </InputLabel>
            <Input type='text' placeholder='Nome do usuário' ref={inputName} />
          </div>

          <div>
            <InputLabel>
              Numero<span>*</span>
            </InputLabel>
            <Input type='number' placeholder='Idade do usuário' ref={inputAge} />
          </div>

        </ContainerInputs>
        <div style={{ width: '100%' }}>
          <InputLabel>
            E-mail<span>*</span>
          </InputLabel>
          <Input type='Email' placeholder='E-mail do usuário' ref={inputEmail} />
        </div>
        <Button type='button' onClick={registerNewUser} theme="primary">
          Cadastrar usuário
        </Button>
      </Form>

      <Button type='button' onClick={() => navigate('/lista-de-usuários')} >ver lista de usuários </Button>
    </Container>
  )
}

export default Home
