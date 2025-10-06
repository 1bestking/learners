# Troubleshooting Guide

## Common Development Issues & Solutions

### ✅ Fixed: Missing `langdetect` dependency

**Error:**
```
Error: The following dependencies are imported but could not be resolved:
  langdetect (imported by...)
```

**Solution:** ✅ **FIXED!**
The `langdetect` package has been installed successfully.

---

### ⚠️ PostCSS Warning (Can be safely ignored)

**Warning:**
```
(node:10696) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of 
file:///C:/Users/DELL/Downloads/postcss.config.js?t=1759776345078 is not specified
```

**Why it happens:**
- Vite/PostCSS is looking for a package.json in the parent directory (`C:\Users\DELL\`)
- This is cosmetic and doesn't affect functionality

**Solution (Optional):**
You can safely ignore this warning. If you want to eliminate it:

1. Create a minimal `package.json` in `C:\Users\DELL\`:
```json
{
  "type": "module"
}
```

Or run:
```powershell
echo '{"type":"module"}' | Out-File -FilePath "C:\Users\DELL\package.json" -Encoding utf8
```

**Impact:** None - this is just a performance optimization warning.

---

## ✅ Your Application is Running Successfully!

```
[0] ➜  Local:   http://localhost:5173/
[1] 🚀 Socket.io server running on port 3001
[1] 📡 Real-time features enabled:
[1]    - Live notifications
[1]    - Real-time chat
[1]    - Grade updates
[1]    - Attendance tracking
[1]    - Collaborative editing
```

### What's Working:
- ✅ Frontend dev server (Vite) on port 5173
- ✅ Backend Socket.io server on port 3001
- ✅ Real-time features enabled
- ✅ All dependencies resolved

---

## Common Issues & Solutions

### 1. Port Already in Use

**Error:** `Error: listen EADDRINUSE: address already in use :::3001`

**Solution:**
```powershell
# Kill process on port 3001
Get-Process -Id (Get-NetTCPConnection -LocalPort 3001).OwningProcess | Stop-Process -Force

# Or change port in server/index.ts
```

### 2. Missing Dependencies

**Error:** `Cannot find module '...'`

**Solution:**
```bash
npm install
```

### 3. Build Errors

**Error:** `Build failed with...`

**Solution:**
```bash
# Clear cache and rebuild
rm -rf node_modules
rm -rf dist
npm install
npm run build
```

### 4. TypeScript Errors

**Error:** `TS2307: Cannot find module...`

**Solution:**
```bash
# Restart TypeScript server in VS Code
# Ctrl+Shift+P -> "TypeScript: Restart TS Server"

# Or reinstall types
npm install --save-dev @types/node
```

### 5. Socket.io Connection Issues

**Error:** `Socket.io connection failed`

**Solution:**
1. Ensure backend server is running: `npm run server`
2. Check CORS settings in `server/index.ts`
3. Verify Socket.io client URL matches server URL

### 6. Vite Hot Module Replacement (HMR) Not Working

**Solution:**
```bash
# Restart dev server
# Stop with Ctrl+C, then:
npm run dev
```

---

## Development Commands

### Start Development
```bash
# Start both frontend and backend
npm run dev:all

# Or separately:
npm run dev      # Frontend only (port 5173)
npm run server   # Backend only (port 3001)
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

---

## Environment Variables

Create `.env.local` file in project root:

```env
# Gemini AI (optional)
VITE_GEMINI_API_KEY=your_api_key_here

# Socket.io (optional, defaults to localhost:3001)
VITE_SOCKET_URL=http://localhost:3001

# Other API keys as needed
```

---

## Performance Tips

### 1. Speed Up npm install
```bash
# Use npm ci for clean installs (faster)
npm ci
```

### 2. Reduce Bundle Size
```bash
# Analyze bundle
npm run build
# Check dist folder size
```

### 3. Clear Cache
```bash
# Clear Vite cache
rm -rf node_modules/.vite

# Clear npm cache
npm cache clean --force
```

---

## Browser Issues

### 1. Clear Browser Cache
- Chrome: `Ctrl+Shift+Delete`
- Edge: `Ctrl+Shift+Delete`
- Firefox: `Ctrl+Shift+Delete`

### 2. Disable Browser Extensions
Some extensions may interfere with development.

### 3. Use Incognito/Private Mode
Test in private browsing to rule out extension issues.

---

## Network Issues

### 1. Check Firewall
Ensure ports 5173 and 3001 are not blocked.

### 2. Check Antivirus
Some antivirus software may block local servers.

### 3. Check Hosts File
Ensure `localhost` resolves correctly:
```
127.0.0.1 localhost
```

---

## Database Issues (If using)

### 1. Connection Failed
- Verify database server is running
- Check connection string in config
- Verify credentials

### 2. Migration Errors
```bash
# Reset database (development only!)
# Run migration scripts
```

---

## Testing Issues

### 1. Tests Failing
```bash
# Clear Jest cache (if using Jest)
npm test -- --clearCache

# Reinstall dependencies
npm ci
```

---

## IDE Issues (VS Code)

### 1. IntelliSense Not Working
```
Ctrl+Shift+P -> "TypeScript: Restart TS Server"
```

### 2. ESLint Not Working
```bash
npm install --save-dev eslint
```

### 3. Extensions to Install
- ESLint
- Prettier
- TypeScript Vue Plugin (Volar)
- Tailwind CSS IntelliSense

---

## Getting Help

### 1. Check Documentation
- [Design System Guide](./DESIGN_SYSTEM_GUIDE.md)
- [Component Examples](./COMPONENT_EXAMPLES.md)
- [API Documentation](./backend/API.md)

### 2. Search Logs
Look for error messages in:
- Browser console (F12)
- Terminal output
- Network tab (F12 -> Network)

### 3. Common Error Patterns
- **Module not found** → Install dependency
- **Port in use** → Kill process or change port
- **CORS error** → Check server CORS config
- **401/403 error** → Check authentication
- **500 error** → Check server logs

---

## Status Check Commands

```bash
# Check if node is running
node --version

# Check if npm is running
npm --version

# List running processes
Get-Process | Where-Object {$_.ProcessName -like "*node*"}

# Check ports in use
netstat -ano | findstr "5173"
netstat -ano | findstr "3001"
```

---

## Quick Fixes Summary

| Issue | Quick Fix |
|-------|-----------|
| Missing dependency | `npm install` |
| Port conflict | Change port or kill process |
| TypeScript errors | Restart TS server |
| Build errors | `npm ci && npm run build` |
| Cache issues | Clear node_modules/.vite |
| Socket.io not connecting | Check server is running |
| Hot reload not working | Restart dev server |

---

## ✅ Your Setup is Ready!

If you see:
```
[0] ➜  Local: http://localhost:5173/
[1] 🚀 Socket.io server running on port 3001
```

**You're all set!** 🎉

Open http://localhost:5173/ in your browser to use the application.

---

**Need more help?** Check the other documentation files or search for the specific error message.
