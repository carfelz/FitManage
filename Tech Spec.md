# Project Technical Specification - FitManage

## Relational Database Schema

The project uses PostgreSQL with Prisma ORM.

### Tables

#### `Member`
Stores user information and serves as the core entity.
- `id`: UUID (Primary Key)
- `firstName`: String
- `lastName`: String
- `email`: String (Unique)
- `createdAt`: DateTime
- `updatedAt`: DateTime
- **Indexes**: `[firstName, lastName]`, `[email]`

#### `MembershipPlan`
Defines available gym plans.
- `id`: UUID (Primary Key)
- `name`: String (Unique)
- `price`: Float
- `durationMonths`: Int
- `timestamps`: Standard fields

#### `Membership`
Links members to plans.
- `id`: UUID (Primary Key)
- `memberId`: UUID (Foreign Key to Member)
- `planId`: UUID (Foreign Key to MembershipPlan)
- `startDate`: DateTime
- `endDate`: DateTime (Calculated based on plan duration)
- `status`: Enum (`ACTIVE`, `CANCELED`, `EXPIRED`)
- `canceledAt`: DateTime (Nullable)
- **Indexes**: `[memberId]`, `[status]`

#### `CheckIn`
Audit log of member entries.
- `id`: UUID (Primary Key)
- `memberId`: UUID (Foreign Key to Member)
- `timestamp`: DateTime
- **Indexes**: `[memberId]`, `[timestamp]`

---

## API Endpoints

### Members
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/members` | Create a new member. |
| `GET` | `/api/members` | List members (supports `?query=` search). |
| `GET` | `/api/members/:id/summary` | Get full member profile, history, and activities. |
| `DELETE` | `/api/members/:id` | Delete a member (if no active membership). |

**Example Search Response (`GET /api/members?query=doe`):**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "memberships": [
      {
        "id": "...",
        "status": "ACTIVE",
        "plan": { "name": "Premium" }
      }
    ]
  }
]
```

### Memberships & Plans
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/plans` | List all available membership plans. |
| `POST` | `/api/memberships` | Assign a plan to a member. |
| `POST` | `/api/memberships/:id/cancel` | Cancel an active membership. |

**Example Assign Request (`POST /api/memberships`):**
```json
{
  "memberId": "uuid",
  "planId": "uuid",
  "startDate": "2024-03-20T10:00:00Z"
}
```

### Activities
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/check-ins` | Record a member check-in. |

**Example Check-in Response:**
```json
{
  "id": "uuid",
  "memberId": "uuid",
  "timestamp": "2024-03-20T10:05:00Z"
}
```

---

## Business & Validation Rules

### General
- **Type Safety**: Enforced strict TypeScript with no `any` types allowed across the stack.
- **Validation**: All incoming requests are validated using **Zod** schemas.
- **Persistence**: Relational integrity enforced via PostgreSQL foreign keys.

### Membership Rules
- **One Active Rule**: A member can only have **one** membership with `ACTIVE` status at any given time.
- **Deletion Guard**: Members with an active or unexpired (`endDate > now`) membership cannot be deleted to maintain billing/history integrity.
- **Cancellation**: Only `ACTIVE` memberships can be canceled. Canceled memberships remain "Valid" until their `endDate` is reached.

### Check-in Logic
- Members can only check in if they have a valid active membership.
- Check-ins are recorded with a high-resolution timestamp for audit purposes.

---

## Concurrency & Race Conditions

### Preventing Double Memberships
To prevent race conditions where two memberships might be assigned to the same user simultaneously (e.g., clicking the button twice in rapid succession):

1.  **Application Level**: The `assignMembership` controller performs a `findFirst` check for any existing `ACTIVE` membership before proceeding with creation.
2.  **Status Check**: The query filters for `status: 'ACTIVE'`, ensuring that even if a previous membership exists, it must be canceled or expired before a new one can be started.
3.  **UI Level**: Buttons are disabled during active requests (loading state) to prevent duplicate submissions.

4.  **NOTE**:
    In high-concurrency production environments, a database-level **Partial Unique Index** on `memberId` where `status = 'ACTIVE'` would be the preferred method to guarantee atomicity at the storage layer.

---

## If 'more time' improvements:
- Add authentication and authorization (Define which employee can do what)
- Add email notifications (e.g. membership expiration, check-in confirmation)
- Add mobile app (e.g. React Native, Flutter)
- Add check-out feature
