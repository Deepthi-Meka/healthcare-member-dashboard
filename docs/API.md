# API Documentation

## Base URL
```
https://api.healthbenefits.com/v1
```

## Authentication
All API requests require authentication using Bearer tokens:

```http
Authorization: Bearer <token>
```

## Endpoints

### Member Information

#### Get Member Profile
```http
GET /member/profile
```

**Response:**
```json
{
  "id": "MBR-12345",
  "name": "John Doe",
  "email": "john.doe@example.com",
  "phone": "(555) 123-4567",
  "dateOfBirth": "1985-06-15",
  "address": {
    "street": "123 Main St",
    "city": "Anytown",
    "state": "CA",
    "zip": "12345"
  },
  "emergencyContact": {
    "name": "Jane Doe",
    "phone": "(555) 987-6543",
    "relationship": "Spouse"
  }
}
```

#### Update Member Profile
```http
PUT /member/profile
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "phone": "(555) 123-4567"
}
```

### Insurance Information

#### Get Insurance Plan Details
```http
GET /insurance/plan
```

**Response:**
```json
{
  "planName": "Premium Health Plus",
  "policyNumber": "HP-789456123",
  "groupNumber": "GRP-001234",
  "effectiveDate": "2025-01-01",
  "renewalDate": "2025-12-31",
  "status": "Active",
  "coverage": [
    {
      "category": "Medical",
      "coverage": "80% after deductible",
      "deductible": 1500,
      "outOfPocketMax": 6000,
      "used": 450,
      "remaining": 5550
    }
  ]
}
```

#### Get Coverage Details
```http
GET /insurance/coverage
```

**Response:**
```json
{
  "medical": {
    "deductible": 1500,
    "coinsurance": "80%",
    "outOfPocketMax": 6000,
    "used": 450
  },
  "prescription": {
    "deductible": 200,
    "copays": {
      "generic": 10,
      "brand": 30,
      "specialty": 50
    }
  },
  "dental": {
    "preventive": "100%",
    "basic": "80%",
    "major": "50%"
  },
  "vision": {
    "exam": "100%",
    "frames": 200,
    "lenses": "100%"
  }
}
```

### Appointments

#### Get Appointments
```http
GET /appointments?status=upcoming&limit=10
```

**Query Parameters:**
- `status`: upcoming, past, all
- `limit`: number of results (default: 10)
- `offset`: pagination offset

**Response:**
```json
{
  "appointments": [
    {
      "id": 1,
      "date": "2025-10-23",
      "time": "14:00",
      "duration": 30,
      "doctor": {
        "id": "DOC-123",
        "name": "Dr. Sarah Smith",
        "specialty": "General Practice",
        "phone": "(555) 111-2222"
      },
      "location": {
        "name": "Main Medical Center",
        "address": "456 Health St, Medical City, CA 12345",
        "room": "Room 102"
      },
      "type": "Annual Physical",
      "status": "confirmed",
      "notes": "Bring insurance card and ID"
    }
  ],
  "totalCount": 5,
  "hasMore": false
}
```

#### Schedule Appointment
```http
POST /appointments
```

**Request Body:**
```json
{
  "doctorId": "DOC-123",
  "date": "2025-10-30",
  "time": "10:00",
  "type": "Consultation",
  "reason": "Follow-up visit",
  "notes": "Experiencing mild symptoms"
}
```

#### Update Appointment
```http
PUT /appointments/{appointmentId}
```

**Request Body:**
```json
{
  "date": "2025-10-31",
  "time": "11:00",
  "notes": "Rescheduled due to conflict"
}
```

#### Cancel Appointment
```http
DELETE /appointments/{appointmentId}
```

### Claims

#### Get Claims History
```http
GET /claims?status=all&limit=20
```

**Query Parameters:**
- `status`: pending, approved, denied, all
- `startDate`: YYYY-MM-DD format
- `endDate`: YYYY-MM-DD format
- `limit`: number of results
- `offset`: pagination offset

**Response:**
```json
{
  "claims": [
    {
      "id": "CLM-001234",
      "submissionDate": "2025-10-15",
      "serviceDate": "2025-10-15",
      "provider": {
        "name": "City Medical Center",
        "npi": "1234567890",
        "phone": "(555) 333-4444"
      },
      "service": {
        "code": "99213",
        "description": "Office visit - established patient",
        "category": "Medical"
      },
      "amount": {
        "billed": 320.00,
        "allowed": 280.00,
        "covered": 280.00,
        "memberResponsibility": 0.00
      },
      "status": "Approved",
      "processedDate": "2025-10-16",
      "explanation": "Covered under preventive care benefit"
    }
  ],
  "summary": {
    "totalClaimed": 1250.00,
    "totalCovered": 1100.00,
    "totalOutOfPocket": 150.00,
    "yearToDate": {
      "deductibleMet": 450.00,
      "outOfPocketMet": 150.00
    }
  }
}
```

#### Submit Claim
```http
POST /claims
```

**Request Body:**
```json
{
  "serviceDate": "2025-10-20",
  "providerId": "PROV-456",
  "serviceCode": "99214",
  "amount": 150.00,
  "diagnosis": "Z00.00",
  "receipts": ["receipt1.pdf", "receipt2.pdf"]
}
```

### Wellness Programs

#### Get Wellness Goals
```http
GET /wellness/goals
```

**Response:**
```json
{
  "goals": [
    {
      "id": 1,
      "title": "Daily Steps",
      "description": "Walk 10,000 steps per day",
      "target": 10000,
      "current": 7845,
      "unit": "steps",
      "startDate": "2025-10-01",
      "endDate": "2025-10-31",
      "progress": 78.45,
      "status": "active"
    }
  ]
}
```

#### Create Wellness Goal
```http
POST /wellness/goals
```

**Request Body:**
```json
{
  "title": "Weekly Exercise",
  "description": "Exercise 150 minutes per week",
  "target": 150,
  "unit": "minutes",
  "duration": 30
}
```

#### Update Goal Progress
```http
PUT /wellness/goals/{goalId}/progress
```

**Request Body:**
```json
{
  "value": 8500,
  "date": "2025-10-21"
}
```

#### Get Available Programs
```http
GET /wellness/programs
```

**Response:**
```json
{
  "programs": [
    {
      "id": 1,
      "title": "Fitness Challenge 2025",
      "description": "Complete 30 workouts in 30 days",
      "duration": 30,
      "startDate": "2025-11-01",
      "endDate": "2025-11-30",
      "participants": 1245,
      "maxParticipants": 2000,
      "reward": {
        "type": "HSA_CREDIT",
        "amount": 50,
        "description": "$50 HSA Credit"
      },
      "requirements": [
        "Complete 30 workouts",
        "Track progress daily",
        "Submit weekly reports"
      ],
      "status": "open_for_registration"
    }
  ]
}
```

#### Join Program
```http
POST /wellness/programs/{programId}/join
```

#### Get Achievements
```http
GET /wellness/achievements
```

**Response:**
```json
{
  "achievements": [
    {
      "id": 1,
      "title": "Step Master",
      "description": "Achieved 10,000 steps for 7 consecutive days",
      "icon": "🏆",
      "points": 100,
      "earnedDate": "2025-10-15",
      "category": "fitness"
    }
  ],
  "totalPoints": 1250,
  "level": "Bronze"
}
```

### Notifications

#### Get Notifications
```http
GET /notifications?unread=true&limit=10
```

**Response:**
```json
{
  "notifications": [
    {
      "id": 1,
      "type": "appointment_reminder",
      "title": "Upcoming Appointment",
      "message": "You have an appointment with Dr. Smith tomorrow at 2:00 PM",
      "date": "2025-10-22T10:00:00Z",
      "read": false,
      "actionUrl": "/appointments/1"
    }
  ]
}
```

#### Mark Notification as Read
```http
PUT /notifications/{notificationId}/read
```

### Support

#### Submit Support Ticket
```http
POST /support/tickets
```

**Request Body:**
```json
{
  "subject": "Question about coverage",
  "message": "I need clarification on my dental benefits",
  "category": "insurance",
  "priority": "normal"
}
```

#### Get Support Tickets
```http
GET /support/tickets
```

**Response:**
```json
{
  "tickets": [
    {
      "id": "TKT-12345",
      "subject": "Question about coverage",
      "status": "open",
      "priority": "normal",
      "createdDate": "2025-10-20T14:30:00Z",
      "lastUpdate": "2025-10-21T09:15:00Z",
      "assignedAgent": "Sarah Johnson"
    }
  ]
}
```

## Error Handling

All API endpoints return appropriate HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `422` - Unprocessable Entity
- `429` - Too Many Requests
- `500` - Internal Server Error

**Error Response Format:**
```json
{
  "error": {
    "code": "INVALID_REQUEST",
    "message": "The request is invalid",
    "details": [
      {
        "field": "email",
        "message": "Email format is invalid"
      }
    ]
  }
}
```

## Rate Limiting

- 1000 requests per hour per user
- 100 requests per minute per user
- Rate limit headers included in responses:
  - `X-RateLimit-Limit`
  - `X-RateLimit-Remaining`
  - `X-RateLimit-Reset`

## Webhooks

Subscribe to real-time updates:

### Appointment Updates
```json
{
  "event": "appointment.confirmed",
  "data": {
    "appointmentId": 123,
    "memberId": "MBR-12345",
    "date": "2025-10-23",
    "time": "14:00"
  },
  "timestamp": "2025-10-21T10:30:00Z"
}
```

### Claim Updates
```json
{
  "event": "claim.processed",
  "data": {
    "claimId": "CLM-001234",
    "memberId": "MBR-12345",
    "status": "approved",
    "amount": 280.00
  },
  "timestamp": "2025-10-21T11:00:00Z"
}
```

## SDK Examples

### JavaScript/React
```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.healthbenefits.com/v1',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
});

// Get member profile
const getMemberProfile = async () => {
  try {
    const response = await api.get('/member/profile');
    return response.data;
  } catch (error) {
    console.error('Error fetching profile:', error);
    throw error;
  }
};

// Schedule appointment
const scheduleAppointment = async (appointmentData) => {
  try {
    const response = await api.post('/appointments', appointmentData);
    return response.data;
  } catch (error) {
    console.error('Error scheduling appointment:', error);
    throw error;
  }
};
```

### cURL Examples
```bash
# Get member profile
curl -X GET "https://api.healthbenefits.com/v1/member/profile" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json"

# Schedule appointment
curl -X POST "https://api.healthbenefits.com/v1/appointments" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "doctorId": "DOC-123",
    "date": "2025-10-30",
    "time": "10:00",
    "type": "Consultation"
  }'
```