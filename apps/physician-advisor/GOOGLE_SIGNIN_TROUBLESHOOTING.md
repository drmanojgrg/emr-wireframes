# Google Sign-In Troubleshooting

## Common Issues & Solutions

### 1. **Google Sign-In Not Enabled in Firebase** ⚠️
**Most Common Issue**

#### Error:
- "Google Sign-In is not enabled"
- "auth/operation-not-allowed"

#### Solution:
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select project: `physicianadvisor-4143a`
3. Click **Authentication** in left sidebar
4. Click **Sign-in method** tab
5. Find **Google** in the providers list
6. Click **Enable**
7. Set support email: `drmanojgrg@gmail.com`
8. Click **Save**

### 2. **Popup Blocked**

#### Error:
- "Pop-up was blocked by your browser"
- "auth/popup-blocked"

#### Solution:
- Allow pop-ups for `localhost:3000` in your browser
- Chrome: Click the blocked icon in address bar
- Safari: Preferences → Websites → Pop-up Windows → Allow for localhost

### 3. **Unauthorized Domain**

#### Error:
- "This domain is not authorized"
- "auth/unauthorized-domain"

#### Solution:
1. Go to Firebase Console → Authentication → Settings
2. Under **Authorized domains**, add:
   - `localhost` (already added by default)
   - Your Vercel domain (for production)

### 4. **Popup Closed**

#### Error:
- "Sign-in popup was closed"
- "auth/popup-closed-by-user"

#### Solution:
- Simply try again
- Complete the sign-in process in the popup

### 5. **Network/CORS Issues**

#### Error:
- Network request failed
- CORS errors in console

#### Solution:
1. Check your internet connection
2. Disable browser extensions (ad blockers)
3. Try in incognito/private mode

## Testing Steps:

### Step 1: Check Firebase Config
Open browser console (F12) and look for:
```
🔥 Firebase enabled - connecting to project: physicianadvisor-4143a
```

If you see an error, check `.env.local` file.

### Step 2: Test Sign-In
1. Go to `http://localhost:3000`
2. Click "Sign in with Google"
3. Watch browser console for errors
4. Check error message in alert

### Step 3: Verify Firebase Console
Check Authentication → Users to see if account was created

## Enable Google Auth (Step-by-Step):

### Option A: Firebase Console UI
1. Visit: https://console.firebase.google.com/project/physicianadvisor-4143a/authentication/providers
2. Click "Google" under Sign-in providers
3. Toggle "Enable" switch ON
4. Enter support email: `drmanojgrg@gmail.com`
5. Click "Save"

### Option B: Manual Check
Go to: https://console.firebase.google.com
1. Select your project
2. Authentication (left sidebar)
3. Sign-in method (top tab)
4. Look for "Google" - should show "Enabled"

## Current Configuration:

**Project**: `physicianadvisor-4143a`
**Auth Domain**: `physicianadvisor-4143a.firebaseapp.com`
**Admin Email**: `drmanojgrg@gmail.com`

## Quick Fix Command:

If Google auth is not enabled, enable it in Firebase Console (no CLI command available for this).

## Still Not Working?

1. **Clear browser cache**
2. **Restart dev server**: 
   ```bash
   # Kill server
   pkill -f "next dev"
   
   # Restart
   npm run dev
   ```
3. **Check Firebase service status**: https://status.firebase.google.com
4. **Try different browser**

## Contact:

If none of these work:
- Check Firebase Console for any project-level issues
- Verify your Firebase project has the Spark (free) or Blaze (paid) plan
- Check if authentication service is enabled for your project

## Success Checklist:

- [ ] Google auth enabled in Firebase Console
- [ ] Support email set to `drmanojgrg@gmail.com`
- [ ] Pop-ups allowed in browser
- [ ] `.env.local` has correct Firebase config
- [ ] Development server running
- [ ] No console errors on page load
- [ ] Can see "Sign in with Google" button
- [ ] Clicking button opens Google popup
- [ ] Can select Google account
- [ ] Redirected back to app after sign-in
- [ ] User profile shows in header
