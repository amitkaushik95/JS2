# JyotishMiracle.com - Digital Astrology Platform

A modular, component-based Single Page Application (SPA) built according to High-Level Design specifications.

## 🏗️ Architecture

### Phase 1 (Current - MVP)
- **Frontend**: Vanilla JavaScript with ES6 Modules
- **Storage**: localStorage-based mock database
- **Structure**: Component-based modular architecture
- **Routing**: Client-side hash-based routing

### Phase 2 (Implemented - Scalable prototype)
- **Frontend**: React SPA (Vite) — see `phase2/frontend`
- **Backend**: Node.js + Express — see `phase2/backend`
- **Database**: MongoDB (Mongoose) — example scaffold
- **Auth**: JWT-based authentication

## 📁 Project Structure

```
JS2/
├── index.html              # Main SPA page
├── admin.html              # Admin panel page
├── styles.css              # Main website styles (BEM methodology)
├── admin.css               # Admin panel styles
├── js/
│   ├── app.js              # Main application entry point
│   ├── components/
│   │   ├── layout/
│   │   │   └── Header.js   # Sticky header component
│   │   ├── hero/
│   │   │   └── HeroCarousel.js  # Hero carousel component
│   │   ├── services/
│   │   │   ├── AboutCarousel.js      # About section carousel
│   │   │   ├── TestimonialSlider.js  # Testimonial slider
│   │   │   └── BookingForm.js        # Consultation form
│   │   ├── remedies/
│   │   │   └── RemediesModal.js      # My Remedies modal
│   │   └── admin/
│   │       └── AdminDashboard.js     # Admin dashboard component
│   └── utils/
│       ├── storage.js       # localStorage operations
│       ├── calculations.js # Age calculation, DOB formatting
│       ├── validation.js   # Input validation & sanitization
│       └── router.js       # Client-side routing
└── assets/
    ├── images/             # Image assets
    └── icons/              # Icon assets
```

## 🚀 Features

### Front-End Components
- ✅ **Sticky Header** with scroll effects and mobile navigation
- ✅ **Hero Carousel** (4 banners, 5s auto-rotate, pause on hover)
- ✅ **About Section** with profile carousel (Dhirendra & Shubh)
- ✅ **Services Grid** (8 service cards, responsive)
- ✅ **Pooja Gallery** with lazy loading and hover effects
- ✅ **Testimonial Slider** (auto-scroll, 5s interval)
- ✅ **Booking Form** with validation (MMDDYY DOB format)
- ✅ **My Remedies** workflow with Customer ID authentication
- ✅ **Lazy Loading** for images (IntersectionObserver)

### Admin Panel
- ✅ **Authentication** (login, forgot password, change password)
- ✅ **CRUD Operations** for Remedy Database
- ✅ **Search Functionality** by Customer ID or Name
- ✅ **Statistics Dashboard** (total customers, remedies)
- ✅ **Data Export** (JSON format)

### Remedy Database Schema

```javascript
{
  "customerId": "JM1001",
  "name": "Rahul Sharma",        // or "customerName" for backward compatibility
  "dob": "12081995",             // MMDDYY format
  "remedies": [                  // New array format (preferred)
    "Wear Yellow Sapphire",
    "Chant Guru Mantra",
    "Offer water to Sun"
  ],
  // OR legacy format (still supported):
  "remedy1": "Wear Yellow Sapphire",
  "remedy2": "Chant Guru Mantra",
  "remedy3": "Offer water to Sun",
  "remedy4": "",
  "remedy5": ""
}
```

## 🎨 Design System

### Color Palette
- **Astro Orange**: `#FF6B35`
- **Golden**: `#D4AF37`
- **Imperial Red**: `#C41E3A`
- **Solar Yellow**: `#FFD700`
- **Header/Footer**: `#000000` (Black, ICICI Bank style)

### Typography
- **Headings**: Cinzel (Google Fonts)
- **Body**: Montserrat (Google Fonts)

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Usage

### Development

1. **Open the website**:
   ```bash
   # Simply open index.html in a browser
   # Or use a local server:
   python -m http.server 8000
   # Then visit http://localhost:8000
   ```

2. **Access Admin Panel**:
   - Navigate to `admin.html` or click "Admin" in header
   - Default credentials:
     - Username: `admin`
     - Password: `admin123`

### Module System

All JavaScript uses ES6 modules. The main entry point is `js/app.js`:

```javascript
import { Header } from './components/layout/Header.js';
import { HeroCarousel } from './components/hero/HeroCarousel.js';
// ... etc
```

## 🔐 Security Considerations

### Current (Phase 1)
- Input sanitization for XSS prevention
- Client-side validation
- localStorage-based authentication (not secure for production)

### Future (Phase 2)
- JWT authentication
- Password hashing (bcrypt)
- Rate limiting
- HTTPS enforcement
- Server-side validation

## 📊 Performance Optimizations

- ✅ Lazy loading for images (IntersectionObserver)
- ✅ Modular code structure (tree-shaking ready)
- ✅ Deferred script loading
- ✅ Optimized CSS (BEM methodology)
- ✅ Minimal dependencies (Vanilla JS)

## 🔄 Migration Path to Phase 2

### Step 1: Replace localStorage
```javascript
// Current
import { getRemediesDatabase } from './utils/storage.js';

// Future
import { getRemediesDatabase } from './api/remedies.js';
// Which calls: fetch('/api/remedies')
```

### Step 2: Add Authentication
```javascript
// Future: JWT-based auth
import { auth } from './utils/auth.js';
auth.login(username, password).then(token => {
  localStorage.setItem('token', token);
});
```

### Step 3: Migrate to React (Optional)
- Convert components to React components
- Use React Router instead of custom router
- State management with Context API or Redux

## 📝 API Integration Placeholders

The codebase includes commented sections for future API integration:

### EmailJS Integration
```javascript
// TODO: Replace with API call
// emailjs.send('service_id', 'template_id', formData)
```

### Telegram Bot Integration
```javascript
// TODO: Replace with API call
// fetch('https://api.telegram.org/bot<TOKEN>/sendMessage', {...})
```

### REST API Integration
```javascript
// TODO: Replace localStorage with API
// fetch('/api/remedies', { method: 'POST', body: JSON.stringify(data) })
```

## 🐛 Troubleshooting

### Modules not loading
- Ensure you're using a local server (not `file://` protocol)
- Check browser console for CORS errors
- Verify all import paths are correct

### localStorage issues
- Check browser privacy settings
- Ensure localStorage is enabled
- Clear browser cache if data seems corrupted

## 📄 License

© 2026 JyotishMiracle.com. All rights reserved.

## 🔗 Future Enhancements

- [ ] Image optimization (WebP format)
- [ ] Service Worker for offline support
- [ ] Progressive Web App (PWA) features
- [ ] Analytics integration
- [ ] SEO optimization
- [ ] Multi-language support
- [ ] Dark mode toggle
