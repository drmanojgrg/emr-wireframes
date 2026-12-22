# Google Authentication Setup

## ✅ Completed Implementation

Your UR-PA system now has Google authentication enabled!

### What Was Added:

1. **Firebase Google Auth Provider** (`/src/lib/firebase.ts`)
   - Imported `GoogleAuthProvider`
   - Configured Google sign-in with account selection prompt

2. **Updated AuthContext** (`/src/contexts/AuthContext.tsx`)
   - Added `loginWithGoogle()` method
   - Real Firebase authentication with `onAuthStateChanged`
   - Auto-detects admin: `drmanojgrg@gmail.com` gets ADMIN role
   - All other Google accounts get PA role

3. **Google Sign In Component** (`/src/components/auth/GoogleSignIn.tsx`)
   - Beautiful Google-styled sign-in button
   - Shows user profile when signed in
   - Sign out functionality
   - Loading states and error handling

4. **Landing Page Integration** (`/src/components/landingPage/SMARTLandingPage.tsx`)
   - Google Sign In button in header
   - Visible on all pages

### Admin Access:

**Admin Email**: `drmanojgrg@gmail.com`

When you sign in with this Google account, you'll have admin privileges to:
- Create new blog posts
- Edit existing posts
- Delete posts
- Publish/unpublish posts

### Firebase Console Setup Required:

To enable Google authentication, you need to:

1. **Go to Firebase Console**: https://console.firebase.google.com
2. **Select your project**: `physicianadvisor-4143a`
3. **Navigate to**: Authentication → Sign-in method
4. **Enable Google**: 
   - Click on "Google"
   - Toggle "Enable"
   - Set support email: `drmanojgrg@gmail.com`
   - Save

5. **Add Authorized Domains** (if deploying):
   - Add your Vercel domain to authorized domains
   - `localhost` is already authorized for development

### Testing:

**Local Development**:
```bash
npm run dev
```
Then visit `http://localhost:3000` and click "Sign in with Google"

**Production**:
Your site: `https://urpa-31b6dubyb-drmanojgrgs-projects.vercel.app`

### How It Works:

1. User clicks "Sign in with Google"
2. Google popup opens for account selection
3. User selects/signs into their Google account
4. Firebase authenticates and returns user info
5. App checks if email is `drmanojgrg@gmail.com`:
   - **Yes** → ADMIN role (can manage blog)
   - **No** → PA role (can view published posts)
6. User info displays in header
7. User can sign out anytime

### Blog Access:

- **Anyone**: Can view published blog posts
- **Signed-in users**: Can see profile in header
- **Admin only** (`drmanojgrg@gmail.com`): Can create/edit/delete posts

### Security:

- Firebase handles all authentication securely
- No passwords stored in your app
- Google OAuth 2.0 secure flow
- Session management handled by Firebase
- Firestore security rules protect data

### Next Steps:

1. Enable Google authentication in Firebase Console
2. Test sign-in locally
3. Deploy to Vercel: `npx vercel --prod`
4. Test on production URL

Your blog is ready to go! 🎉
