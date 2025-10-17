# Streamoid Backend 
## Tech Stack

- **Node.js** (v20+)  
- **Express** (v5)  
- **Sequelize **  
- **SQLite**  
- **Docker**  

---

## API Endpoints

### Products

- `GET /products` – List all products  
- `GET /products/search?name=<query>` – Search products by name   

### CSV Upload

- `POST /upload/csv` – Upload CSV file of products  
  - Validates rows  
  - Stores new products or updates existing ones  
  - Returns `stored` count and `failed` rows with errors  

---

## Docker Usage

Build and run the backend in a container:

```bash
docker compose build --no-cache
docker compose up
