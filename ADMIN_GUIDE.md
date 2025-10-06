# Admin Dashboard Guide

Complete guide to using your portfolio admin dashboard.

## 🔐 Accessing the Admin Dashboard

### Login Credentials
- **URL**: `http://localhost:3000/admin/login` (or your deployed URL)
- **Username**: `admin`
- **Password**: `admin`

### Security Notes
⚠️ **IMPORTANT**: For production, you should:
1. Change the default credentials in the code
2. Implement proper authentication (JWT, sessions, etc.)
3. Use environment variables for credentials
4. Add rate limiting to login endpoint

## 📊 Dashboard Overview

The admin dashboard has two main sections:

### 1. Projects Management
- View all projects
- Add new projects
- Edit existing projects
- Delete projects
- Mark projects as featured
- Reorder projects

### 2. Messages Management
- View contact form submissions
- Mark messages as read
- Delete messages
- Email links for quick replies

## 🚀 Getting Started

### Step 1: Access the Dashboard

1. Navigate to `/admin/login`
2. Enter credentials:
   - Username: `admin`
   - Password: `admin`
3. Click "Sign In"
4. You'll be redirected to the dashboard

### Step 2: Navigate the Dashboard

**Header Controls:**
- **Projects Tab**: Manage your projects
- **Messages Tab**: View contact submissions
- **View Site**: Opens portfolio in new tab
- **Theme Toggle**: Switch dark/light mode
- **Logout**: Sign out of dashboard

## 📁 Managing Projects

### Adding a New Project

1. Click **"Add Project"** button (top right)
2. Fill in the form:

**Required Fields:**
- **Project Title**: Name of your project
- **Short Description**: Brief overview (1-2 sentences)
- **Tech Stack**: Technologies used (comma-separated)

**Optional Fields:**
- **Detailed Description**: Full project description
- **GitHub URL**: Link to repository
- **Live Demo URL**: Link to live project
- **Image URL**: Project screenshot/thumbnail
- **Display Order**: Number (lower = appears first)
- **Featured**: Toggle to mark as featured

3. Click **"Create Project"**
4. Project appears immediately on your portfolio

### Example Project Data

```
Title: E-Commerce Platform
Short Description: A full-featured online store with payment integration
Long Description: Built a complete e-commerce solution featuring...
Tech Stack: React, Node.js, MongoDB, Stripe, Tailwind CSS
GitHub URL: https://github.com/yourusername/project
Live URL: https://project.vercel.app
Display Order: 1
Featured: Yes
```

### Editing a Project

1. Find the project in the list
2. Click the **Edit** button (blue pencil icon)
3. Update any fields
4. Click **"Update Project"**
5. Changes appear immediately

### Deleting a Project

1. Find the project in the list
2. Click the **Delete** button (red trash icon)
3. Confirm deletion in popup
4. Project is removed permanently

**⚠️ Warning**: Deletion is permanent and cannot be undone!

### Project Display Order

Projects are sorted by the "Display Order" field:
- **Lower numbers** appear first (e.g., order: 1, 2, 3)
- **Same order** sorts by creation date
- **Example**: Order 0 appears before order 1

### Featured Projects

- Toggle "Featured" to highlight important projects
- Featured projects can be queried separately via API
- You can have multiple featured projects

## 📧 Managing Messages

### Viewing Messages

1. Click **"Messages"** tab
2. See all contact form submissions
3. **Unread messages** are highlighted with primary border
4. **Badge** shows count of unread messages

### Message Information

Each message shows:
- **Name**: Sender's name
- **Email**: Clickable mailto link
- **Message**: Full text
- **Date**: When it was sent
- **Status**: Read or unread

### Marking as Read

1. Find an unread message (blue border)
2. Click **green checkmark** button
3. Message becomes marked as read (faded)

### Deleting Messages

1. Find the message
2. Click **red trash** button
3. Confirm deletion
4. Message is removed permanently

### Replying to Messages

1. Click on the email address
2. Your default email client opens
3. Compose your reply
4. Send as normal

## 🎨 Dashboard Features

### Responsive Design
- **Desktop**: Full sidebar navigation
- **Tablet**: Collapsible sidebar
- **Mobile**: Tab buttons for sections

### Real-time Updates
- Projects update instantly
- Messages refresh automatically
- No page reload needed

### Visual Indicators
- **Unread badge**: Shows unread message count
- **Featured tag**: Highlights featured projects
- **Color coding**: Blue = edit, Red = delete, Green = mark read

### Theme Support
- Dashboard respects system theme
- Toggle between light/dark mode
- Preference is saved

## 🔧 Backend API Endpoints

The dashboard uses these protected endpoints:

### Projects
```
POST   /api/projects           - Create project
GET    /api/projects           - List all projects
GET    /api/projects/:id       - Get single project
PUT    /api/projects/:id       - Update project
DELETE /api/projects/:id       - Delete project
```

### Messages
```
GET    /api/admin/messages          - List all messages
PATCH  /api/admin/messages/:id/read - Mark as read
DELETE /api/admin/messages/:id      - Delete message
```

### Authentication
```
POST   /api/admin/login        - Login (returns success)
```

## 🔒 Security Features

### Authentication
- Login required for all protected routes
- Credentials stored in localStorage
- Headers sent with each request

### Headers Format
```javascript
{
  'x-admin-username': 'admin',
  'x-admin-password': 'admin'
}
```

### Protected Actions
- Creating projects
- Editing projects
- Deleting projects
- Viewing messages
- Managing messages

## 💡 Tips & Best Practices

### Project Management
1. **Use Clear Titles**: Make them descriptive
2. **Write Good Descriptions**: Explain what you built
3. **List All Technologies**: Don't miss any
4. **Add Both Links**: GitHub + Live demo
5. **Order Strategically**: Put best projects first
6. **Feature Selectively**: Only highlight the best

### Content Writing
- **Short Description**: One sentence, clear purpose
- **Long Description**: Features, your role, impact
- **Tech Stack**: Most important technologies first
- **URLs**: Always use full URLs with https://

### Organization
- **Consistent Ordering**: Use gaps (10, 20, 30) for easy reordering
- **Regular Updates**: Keep projects current
- **Remove Old Projects**: Clean up outdated work
- **Featured Projects**: Rotate periodically

### Message Management
- **Check Daily**: Don't miss opportunities
- **Mark as Read**: Stay organized
- **Reply Promptly**: Within 24 hours
- **Delete Spam**: Keep inbox clean
- **Archive Important**: Save before deleting

## 🐛 Troubleshooting

### Can't Login
**Problem**: Invalid credentials error

**Solutions**:
1. Verify username: `admin` (lowercase)
2. Verify password: `admin` (lowercase)
3. Clear browser cache
4. Try incognito/private mode
5. Check browser console for errors

### Projects Not Showing
**Problem**: Empty project list

**Solutions**:
1. Check backend is running
2. Verify MongoDB connection
3. Run seed script: `node seed.js`
4. Check browser console
5. Refresh the page

### Can't Add Project
**Problem**: Form submission fails

**Solutions**:
1. Fill all required fields (marked with *)
2. Use commas for tech stack
3. Check URLs are valid (https://)
4. Verify backend is running
5. Check browser console for errors

### Session Expired
**Problem**: Redirected to login

**Solutions**:
1. Login again
2. Check localStorage is enabled
3. Clear browser data
4. Try different browser

### Changes Not Appearing
**Problem**: Updates don't show

**Solutions**:
1. Refresh the page
2. Clear browser cache
3. Check backend logs
4. Verify MongoDB connection
5. Hard refresh (Ctrl+F5 or Cmd+Shift+R)

## 📱 Mobile Usage

### Accessing on Mobile
1. Open browser on phone
2. Navigate to admin URL
3. Login with credentials
4. Use touch-friendly interface

### Mobile Features
- Tab navigation for sections
- Swipe-friendly cards
- Touch-optimized buttons
- Responsive forms
- Mobile-friendly modals

### Mobile Tips
- Use landscape for forms
- Zoom if text is small
- Use "Add to Home Screen" for quick access
- Mobile data might be slow with images

## 🔄 Workflow Examples

### Adding Your First Project
```
1. Click "Add Project"
2. Enter: "My Portfolio Website"
3. Description: "Personal portfolio built with Next.js"
4. Tech: "Next.js, Tailwind CSS, MongoDB"
5. Add GitHub URL
6. Set Featured: Yes
7. Order: 1
8. Click "Create Project"
9. View on your portfolio homepage
```

### Daily Message Check
```
1. Login to dashboard
2. Go to Messages tab
3. Check badge for unread count
4. Read each message
5. Click email to reply
6. Mark as read after replying
7. Delete spam/irrelevant messages
8. Logout
```

### Updating Project Details
```
1. Go to Projects tab
2. Find project to update
3. Click Edit button
4. Update description/tech stack
5. Click "Update Project"
6. Verify changes on portfolio
7. Test all links
```

## 🎓 Advanced Usage

### Bulk Operations
Currently not supported, but you can:
- Delete projects one by one
- Update via API directly
- Use MongoDB Compass for bulk edits

### API Integration
You can integrate with other tools:
```javascript
// Example: Create project via API
const response = await fetch('http://localhost:5000/api/projects', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'x-admin-username': 'admin',
    'x-admin-password': 'admin'
  },
  body: JSON.stringify({
    title: 'New Project',
    description: 'Description here',
    techStack: ['React', 'Node.js'],
    // ... other fields
  })
});
```

### Custom Modifications
Want to add features? Edit:
- `frontend/app/admin/dashboard/page.js` - Main dashboard
- `frontend/components/admin/ProjectForm.js` - Project form
- `backend/routes/projects.js` - Project API
- `backend/routes/admin.js` - Admin API

## 📊 Keyboard Shortcuts

Currently not implemented, but you could add:
- `Ctrl/Cmd + N` - New project
- `Escape` - Close modal
- `Ctrl/Cmd + S` - Save form
- `Tab` - Navigate form fields

## 🔐 Changing Credentials

### Frontend (Login Check)
File: `frontend/app/admin/login/page.js`
```javascript
// Line 21-29: Update credentials
if (username === 'YOUR_USERNAME' && password === 'YOUR_PASSWORD') {
  // ...
}
```

### Backend (API Auth)
File: `backend/routes/admin.js`
```javascript
// Line 6-17: Update credentials
if (username === 'YOUR_USERNAME' && password === 'YOUR_PASSWORD') {
  next();
}
```

File: `backend/routes/projects.js`
```javascript
// Line 6-17: Update credentials  
if (username === 'YOUR_USERNAME' && password === 'YOUR_PASSWORD') {
  next();
}
```

**Remember**: Change in all three places!

## 🎯 Best Practices Summary

✅ **DO:**
- Check messages daily
- Reply to inquiries promptly
- Keep projects updated
- Use clear, descriptive titles
- Test all links regularly
- Mark messages as read
- Delete processed messages
- Feature your best work
- Use consistent formatting
- Log out when done

❌ **DON'T:**
- Leave messages unread for days
- Delete messages without reading
- Use vague project titles
- Forget to add links
- Leave broken links
- Use the default password in production
- Share admin credentials
- Make too many projects "featured"
- Forget to order projects
- Leave the dashboard logged in

## 📚 Additional Resources

- [Main README](README.md) - Full documentation
- [CUSTOMIZATION.md](CUSTOMIZATION.md) - How to customize
- [DEPLOYMENT.md](DEPLOYMENT.md) - Deploy to production
- [TROUBLESHOOTING.md](TROUBLESHOOTING.md) - Fix issues

## 🆘 Getting Help

If you need help:
1. Check this guide
2. Read TROUBLESHOOTING.md
3. Check browser console
4. Check backend logs
5. Open a GitHub issue

## 🎉 Summary

You now have a powerful admin dashboard to:
- ✅ Manage all your projects
- ✅ Add/edit/delete projects easily
- ✅ View contact submissions
- ✅ Respond to inquiries
- ✅ Keep your portfolio updated
- ✅ Control what visitors see

**Admin URL**: `/admin/login`
**Credentials**: `admin / admin`

Enjoy managing your portfolio! 🚀

---

**Last Updated**: 2025
**Version**: 1.0.0

