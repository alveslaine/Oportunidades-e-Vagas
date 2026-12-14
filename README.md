# 💼 Oportunidades e Vagas

Aplicação web desenvolvida para registrar e acompanhar candidaturas a vagas de emprego, permitindo organizar informações e facilitar o controle dos processos seletivos.

O projeto foi desenvolvido com Angular no frontend e Java com Spring Boot no backend, utilizando uma API REST para a comunicação entre as aplicações.

## 🎯 Objetivo

O objetivo da aplicação é centralizar o gerenciamento de candidaturas em um único lugar, permitindo acompanhar as oportunidades às quais o usuário se candidatou e organizar as informações de cada processo seletivo.

## 🚀 Funcionalidades

- Cadastro de vagas.
- Listagem de vagas cadastradas.
- Atualização das informações das vagas.
- Exclusão de vagas.
- Consulta de vagas por identificador.
- Organização e acompanhamento das candidaturas.

## 🛠️ Tecnologias utilizadas

### Frontend
- Angular
- TypeScript
- HTML5
- CSS3

### Backend
- Java
- Spring Boot
- Spring Data JPA
- API REST
- Maven

### Banco de dados
- MySQL
- PostgreSQL (ambiente de produção)

### Ferramentas
- Git e GitHub
- Visual Studio Code
- Spring Tool Suite
- Insomnia
- Render

## 🏗️ Estrutura do projeto

O projeto está organizado em duas aplicações principais:

```text
Oportunidades-e-Vagas/
│
├── backend/
│   └── src/
│       ├── main/
│       │   ├── java/
│       │   │   └── com/oportunidades/oportunidades/
│       │   │       ├── controller/
│       │   │       ├── model/
│       │   │       ├── repository/
│       │   │       ├── service/
│       │   │       └── OportunidadesApplication.java
│       │   │
│       │   └── resources/
│       │
│       └── test/
│
└── frontend/
    └── src/
        └── app/
```

### Organização do backend

- **Controller:** recebe as requisições HTTP e disponibiliza os endpoints da API.
- **Service:** concentra as regras de negócio e a lógica da aplicação.
- **Repository:** realiza a comunicação com o banco de dados por meio do Spring Data JPA.
- **Model:** representa as entidades utilizadas pela aplicação.

## 🔗 API REST

A API disponibiliza operações CRUD para o gerenciamento das vagas.

| Método HTTP | Endpoint | Descrição |
|---|---|---|
| GET | `/vagas` | Lista todas as vagas |
| GET | `/vagas/{id}` | Busca uma vaga pelo ID |
| POST | `/vagas` | Cadastra uma nova vaga |
| PUT | `/vagas/{id}` | Atualiza uma vaga existente |
| DELETE | `/vagas/{id}` | Exclui uma vaga |

## ⚙️ Como executar o projeto

### Pré-requisitos

- Java JDK 17
- Node.js e npm
- Angular CLI
- MySQL
- Git

### 1. Clonar o repositório

```bash
git clone https://github.com/alveslaine/Oportunidades-e-Vagas.git
```

### 2. Executar o backend

Acesse a pasta do backend:

```bash
cd Oportunidades-e-Vagas/backend
```

Configure as propriedades de conexão com o banco de dados no arquivo `application.properties`, conforme o ambiente utilizado.

Execute a aplicação:

```bash
./mvnw spring-boot:run
```

No Windows, também é possível executar:

```bash
mvnw.cmd spring-boot:run
```

### 3. Executar o frontend

Em outro terminal, acesse a pasta do frontend:

```bash
cd Oportunidades-e-Vagas/frontend
```

Instale as dependências:

```bash
npm install
```

Execute a aplicação:

```bash
ng serve
```

A aplicação ficará disponível em:

```text
http://localhost:4200
```

## 🧪 Testes

O backend possui testes automatizados utilizando a estrutura de testes do Spring Boot.

Para executar os testes, utilize:

```bash
./mvnw test
```

No Windows:

```bash
mvnw.cmd test
```

## ☁️ Deploy

O backend está hospedado na plataforma Render.

**API:** https://oportunidades-e-vagas.onrender.com

## 👩‍💻 Desenvolvedora

**Elaine Alves Silva**

- GitHub: https://github.com/alveslaine
- LinkedIn: https://www.linkedin.com/in/elaine-alves-silva/
- Portfólio: https://alveslaine.github.io/portfolio/
