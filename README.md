# SecureGuard Insurance - Full Stack Web Application

A complete insurance company website built with React.js and Node.js/Express, featuring a modern UI and comprehensive backend API.

## Project Structure

```
insurance-app/
├── src/                           # React Frontend
│   ├── components/              # React Components
│   │   ├── Header.js
│   │   ├── Hero.js
│   │   ├── Services.js
│   │   ├── Features.js
│   │   ├── Pricing.js
│   │   ├── Contact.js
│   │   └── Footer.js
│   ├── services/                # API Service
│   │   └── api.js
│   ├── styles/                  # CSS Stylesheets
│   │   ├── Header.css
│   │   ├── Hero.css
│   │   ├── Services.css
│   │   ├── Features.css
│   │   ├── Pricing.css
│   │   ├── Contact.css
│   │   └── Footer.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── server/                        # Node.js Backend
│   ├── models/                  # MongoDB Models
│   │   ├── Service.js
│   │   ├── Pricing.js
│   │   ├── Contact.js
│   │   ├── User.js
│   │   ├── Policy.js
│   │   ├── Claim.js
│   │   └── Quote.js
│   ├── routes/                  # API Routes
│   │   ├── services.js
│   │   ├── pricing.js
│   │   ├── contact.js
│   │   ├── auth.js
│   │   ├── claims.js
│   │   ├── policies.js
│   │   └── quotes.js
│   ├── index.js                 # Main Server File
│   └── package.json
├── public/                        # Public Assets
├── package.json                   # Frontend Dependencies
└── .env.example                   # Environment Variables Template

```

## Features

### Frontend (React)
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI Components**: Header, Hero section, Services, Features, Pricing, Contact, and Footer
- **Theme Toggle**: Dark/Light mode support
- **Contact Form**: Functional form with validation
- **API Integration**: Communicates with backend API using Axios
- **Smooth Animations**: CSS animations and transitions for better UX

### Backend (Node.js/Express)
- **MongoDB Integration**: Full database support with Mongoose ODM
- **RESTful API**: Complete CRUD operations for all resources
- **Authentication**: JWT-based user authentication
- **User Management**: Registration, login, and profile management
- **Policy Management**: Create, read, update, and delete insurance policies
- **Claims Processing**: Submit and track insurance claims
- **Contact Management**: Manage customer inquiries
- **Quote Generation**: Automated pricing quotes

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Installation

#### 1. Clone the Repository
```bash
git clone <repository-url>
cd insurance-app
```

#### 2. Setup Environment Variables
```bash
cp .env.example .env
```

Edit `.env` file and update:
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/insurance-db
JWT_SECRET=your-super-secret-jwt-key
CORS_ORIGIN=http://localhost:3000
REACT_APP_API_URL=http://localhost:5000/api
```

#### 3. Install Frontend Dependencies
```bash
npm install
```

#### 4. Install Backend Dependencies
```bash
cd server
npm install
cd ..
```

#### 5. Start MongoDB
Make sure MongoDB is running on your system.

#### 6. Run the Application

**Option A: Run both frontend and backend simultaneously**
```bash
npm run dev
```

**Option B: Run separately**

Terminal 1 (Backend):
```bash
npm run server:dev
```

Terminal 2 (Frontend):
```bash
npm start
```

The frontend will open at `http://localhost:3000`
The backend will run at `http://localhost:5000`

## API Endpoints

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:id` - Get service by ID
- `POST /api/services` - Create service (Admin)
- `PUT /api/services/:id` - Update service (Admin)
- `DELETE /api/services/:id` - Delete service (Admin)

### Pricing
- `GET /api/pricing` - Get all pricing plans
- `GET /api/pricing?serviceType=health` - Get pricing by service type
- `GET /api/pricing/:id` - Get pricing by ID
- `POST /api/pricing` - Create pricing plan (Admin)
- `PUT /api/pricing/:id` - Update pricing plan (Admin)
- `DELETE /api/pricing/:id` - Delete pricing plan (Admin)

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (Protected)
- `PUT /api/auth/profile` - Update user profile (Protected)

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contacts (Admin)
- `GET /api/contact/:id` - Get contact by ID
- `PUT /api/contact/:id` - Update contact (Admin)
- `DELETE /api/contact/:id` - Delete contact (Admin)

### Policies
- `GET /api/policies` - Get all policies (Admin)
- `GET /api/policies/:id` - Get policy by ID
- `POST /api/policies` - Create policy
- `PUT /api/policies/:id` - Update policy
- `DELETE /api/policies/:id` - Delete policy
- `GET /api/policies/user/:userId` - Get user's policies

### Claims
- `GET /api/claims` - Get all claims (Admin)
- `GET /api/claims/:id` - Get claim by ID
- `POST /api/claims` - Submit claim
- `PUT /api/claims/:id` - Update claim (Admin)
- `GET /api/claims/user/:userId` - Get user's claims

### Quotes
- `GET /api/quotes` - Get all quotes (Admin)
- `GET /api/quotes/:id` - Get quote by ID
- `POST /api/quotes` - Request quote
- `PUT /api/quotes/:id` - Update quote (Admin)
- `GET /api/quotes/email/:email` - Get quotes by email

## Component Documentation

### Header Component
- Sticky navigation bar
- Logo and brand name
- Menu navigation with smooth scroll
- Dark mode toggle
- Get Quote button

### Hero Section
- Eye-catching banner
- Call-to-action buttons
- Animated headline

### Services Section
- Grid layout of insurance services
- Service cards with icons and descriptions
- Hover animations
- Learn More buttons

### Features Section
- Key advantages of using SecureGuard
- Icon-based feature display
- Responsive grid layout

### Pricing Section
- Three pricing tiers (Basic, Professional, Premium)
- Featured plan highlighting
- Plan features list
- Choose Plan buttons

### Contact Section
- Contact information display
- Contact form with validation
- Multiple service type selection
- Success/Error message handling

### Footer
- Company information
- Quick links
- Legal links
- Social media links
- Year-based copyright

## Authentication

### Register
```bash
POST /api/auth/register
Body: {
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "555-0000"
}
```

### Login
```bash
POST /api/auth/login
Body: {
  "email": "john@example.com",
  "password": "password123"
}
```

Response includes JWT token for authenticated requests.

## Usage Example

### Submit Contact Form (Frontend)
```javascript
import { submitContactForm } from './services/api';

const formData = {
  name: 'John Doe',
  email: 'john@example.com',
  phone: '555-0000',
  serviceType: 'health',
  message: 'I need health insurance'
};

try {
  const response = await submitContactForm(formData);
  console.log('Form submitted:', response);
} catch (error) {
  console.error('Error:', error);
}
```

### Request a Quote (Frontend)
```javascript
import { requestQuote } from './services/api';

const quoteData = {
  name: 'Jane Doe',
  email: 'jane@example.com',
  phone: '555-1111',
  serviceType: 'auto',
  coverage: 'Full Coverage'
};

try {
  const response = await requestQuote(quoteData);
  console.log('Quote generated:', response);
} catch (error) {
  console.error('Error:', error);
}
```

## Styling

The application uses:
- **CSS Modules**: Individual CSS files for each component
- **Flexbox & Grid**: Modern layout techniques
- **Responsive Design**: Mobile-first approach
- **Animations**: Smooth transitions and keyframe animations
- **Dark Mode**: CSS variables and media queries

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Database Schema

### User Schema
- firstName, lastName, email, password
- phone, address, city, state, zipCode
- policies (array of Policy references)
- timestamps

### Policy Schema
- policyNumber, user, serviceType, planType
- startDate, endDate, premium, coverageAmount
- status, documents, renewalDate, autoRenewal
- timestamps

### Claim Schema
- claimNumber, policy, user, claimType
- incidentDate, filedDate, description, claimAmount
- approvedAmount, status, documents, reviewedBy
- timestamps

### Contact Schema
- name, email, phone, serviceType
- message, status, response, respondedAt
- timestamps

### Quote Schema
- quoteNumber, name, email, phone
- serviceType, coverage, estimatedPrice
- status, expiresAt, details
- timestamps

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check MONGODB_URI in .env file
- Try connecting to local instance: `mongodb://localhost:27017/insurance-db`

### CORS Error
- Update CORS_ORIGIN in .env to match frontend URL
- Ensure backend is running on correct port

### Port Already in Use
- Backend: `lsof -i :5000` (Mac/Linux) and kill the process
- Frontend: Change port by running `PORT=3001 npm start`

## Future Enhancements

- Payment gateway integration (Stripe/PayPal)
- Email notifications
- SMS alerts
- Admin dashboard
- Document upload functionality
- Video tutorials
- Live chat support
- Multi-language support
- Advanced analytics

## License

This project is open source and available under the ISC License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For support, email support@secureguard.com or open an issue in the repository.

---

**Note**: This is a demonstration project. In production, ensure proper security measures, data validation, and compliance with insurance regulations.
