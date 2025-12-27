# Backend Integration Contract

This document outlines the requirements for integrating the **Visitor Management Guard App** with a real Node.js backend.

## 1. QR Code Specification

When generating QR codes for visitors (e.g., from a Resident App or Web Portal), the payload should follow this format.

### Option A: Simple Token (Recommended for MVP)
The QR code should simply contain a unique, random string (UUID or similar) that maps to a specific visit record in the database.

*   **Format**: Plain Text string.
*   **Example**: `v_550e8400-e29b-41d4-a716-446655440000`
*   **Process**:
    1.  Guard scans code.
    2.  App sends payload `v_550e8400...` to `POST /api/v1/scan`.
    3.  Backend looks up the token, checks if valid (time, status), and returns success/fail.

### Option B: Signed JWT (Offline Capable)
For more advanced setups where offline verification is needed, use a JWT.
*   **Payload**: `{ "visitorId": "...", "unit": "A-10-2", "validDate": "2024-12-25", "exp": 1700000000 }`
*   **Security**: Signed with a shared secret or private key known to the Guard App.

---

## 2. API Endpoints

The backend must implement the following REST API endpoints to replace the `MockApiService`.

**Base URL**: `https://api.yourdomain.com/v1`

### Authentication
**POST** `/auth/login`
*   **Body**: `{ "username": "string", "pin": "string" }`
*   **Response**:
    ```json
    {
      "token": "jwt-access-token",
      "user": { "id": "1", "name": "Guard Name", "role": "GUARD" }
    }
    ```

### Check-In / Scan
**POST** `/check-in/scan`
*   **Headers**: `Authorization: Bearer <token>`
*   **Body**: `{ "code": "qr-payload-string" }`
*   **Response (Success)**:
    ```json
    {
      "success": true,
      "message": "Access Granted",
      "visitor": {
        "id": "123",
        "name": "John Doe",
        "vehiclePlate": "ABC 1234",
        "targetUnit": "A-10-02",
        "status": "CHECKED_IN"
      }
    }
    ```
*   **Response (Failure)**:
    ```json
    {
      "success": false,
      "message": "Token Expired / Invalid"
    }
    ```

### Manual Registration
**POST** `/visitors/entry`
*   **Body**:
    ```json
    {
      "name": "Jane Smith",
      "vehiclePlate": "W 123 X",
      "mobileNumber": "0123456789",
      "visitorType": "GUEST",
      "targetUnit": "B-05-01"
    }
    ```

### Visitor List
**GET** `/visitors?status=CHECKED_IN`
*   **Response**: `[ { ...visitor object... }, ... ]`
