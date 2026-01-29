Projekt w Angularze i node będący fanowską aplikacją na temat Wisły Płock.

### Wymagania do uruchomienia

- Docker
- Docker Compose

### Szybki start

1. Sklonuj repozytorium i przejdź do katalogu głównego projektu.
2. Uruchom polecenie:

   ```bash
   docker-compose up --build
   ```

3. Usługi zostaną uruchomione na portach:
   - Frontend: http://localhost:4200
   - Backend: http://localhost:5000

### Uruchamianie transfermarkt-api

# Clone the repository

$ git clone https://github.com/felipeall/transfermarkt-api.git

# Go to the project's root folder

$ cd transfermarkt-api

# Build the Docker image

$ docker build -t transfermarkt-api .

# Instantiate the Docker container

$ docker run -d -p 8000:8000 transfermarkt-api

# Access the API local page

$ open http://localhost:8000/
