## 🔑 Acesso ao Sistema (Credenciais Padrão)

### Caso 1: Banco de Dados com Dados Existentes (Padrão/Carga Inicial)
Se o banco de dados for iniciado utilizando a carga de dados existente (`carga_inicial.sql`), as credenciais do administrador padrão contidas nos dados pré-existentes são:
* **E-mail:** `admin@admin.com`
* **Senha:** `admin`

### Caso 2: Banco de Dados Vazio (Sem nenhum Administrador)
Se o banco de dados for iniciado totalmente vazio (sem a carga inicial e sem nenhum usuário `ADMIN` na tabela), o mecanismo automático do sistema (*Database Seeder*) criará um novo administrador de segurança com as seguintes credenciais:
* **E-mail:** `admin@admin.com`
* **Senha:** `admin123`


---

## 🚀 Como Executar o Projeto

Certifique-se de ter o **Docker** e o **Docker Compose** instalados em sua máquina.

1. Baixe ou clone este repositório.
2. Abra o terminal na raiz do projeto (onde está o arquivo `docker-compose.yml`).
3. Execute o comando para construir as imagens e subir os containers:
   ```bash
   docker-compose up --build

Após o carregamento, acesse as aplicações nos seguintes endereços:

Front-end (React): http://localhost:5173

Back-end (API Spring Boot): http://localhost:8080

Banco de Dados (PostgreSQL): localhost:5432 (Banco: banco_insumos)
