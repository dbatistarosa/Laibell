# Laibell API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication
All endpoints require Clerk authentication. Include the token in the `Authorization` header.

## Endpoints

### Health Check
- **GET** `/health`
- Check if the service is healthy

### Models
- **GET** `/models`
- List all available AI models

### Generations
- **POST** `/generations`
  - Create a new generation
  - Body:
    ```json
    {
      "prompt": "A cat sitting on a desk",
      "modelKey": "flux-pro-1.0",
      "width": 1024,
      "height": 1024,
      "quality": "high",
      "guidanceScale": 7.5
    }
    ```

- **GET** `/generations/list`
  - List user's recent generations

- **GET** `/generations/[id]`
  - Get details of a specific generation

### User
- **GET** `/user/me`
  - Get current user profile

## Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

## Rate Limiting
- 100 requests/min for anonymous
- 1000 requests/min for authenticated users
