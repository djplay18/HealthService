# To-Do List Application

A modern, fully-featured to-do list application with local storage functionality. Tasks persist across browser sessions and include filtering, priority levels, and due dates.

## Features

✅ **Add Tasks** - Create new to-do items
✅ **Mark Complete** - Toggle task completion status
✅ **Delete Tasks** - Remove individual tasks
✅ **Filter Tasks** - View all, active, or completed tasks
✅ **Priority Levels** - Set task priority (low, medium, high)
✅ **Due Dates** - Assign due dates to tasks
✅ **Statistics** - View task counts at a glance
✅ **Local Storage** - All tasks persist in browser storage
✅ **Responsive Design** - Works on desktop and mobile devices
✅ **Clean UI** - Modern, intuitive interface with smooth animations

## How to Use

1. **Open the app** - Open `index.html` in your web browser
2. **Add a task** - Type a task in the input field and click "Add Task" or press Enter
3. **Complete a task** - Check the checkbox next to a task to mark it complete
4. **Delete a task** - Click the "Delete" button on any task
5. **Filter tasks** - Click the filter buttons (All, Active, Completed) to view different task sets
6. **Clear tasks** - Use "Clear Completed" to remove finished tasks or "Clear All" to start fresh

## File Structure

```
todo-app/
├── index.html      # HTML structure
├── styles.css      # Styling and animations
├── app.js          # Application logic and local storage
└── README.md       # Documentation
```

## Local Storage

The application uses the browser's `localStorage` API to persist tasks:
- Tasks are automatically saved when added, completed, or deleted
- Tasks are loaded when the page is refreshed
- Storage key: `todoList`
- Maximum storage: ~5MB (varies by browser)

## Browser Support

- Chrome/Edge 4+
- Firefox 3.5+
- Safari 4+
- IE 8+
- All modern mobile browsers

## Technical Details

### Task Object Structure
```javascript
{
  id: number,           // Unique identifier (timestamp)
  text: string,         // Task description
  completed: boolean,   // Completion status
  priority: string,     // 'low', 'medium', or 'high'
  createdAt: string,    // ISO timestamp
  dueDate: string|null  // ISO date string
}
```

### Storage Implementation
The `TodoApp` class handles all storage operations:
- `saveToStorage()` - Serializes and saves todos to localStorage
- `loadFromStorage()` - Deserializes and loads todos from localStorage
- Error handling for storage quota exceeded

## Customization

You can customize the app by modifying:
- **Colors** - Edit CSS variables in `styles.css` (`:root` section)
- **Storage key** - Change `storageKey` property in `app.js`
- **Priority levels** - Modify the priority badge logic in `render()`
- **Date format** - Edit `formatDate()` method in `app.js`

## Tips

- Clear your browser's storage if you want to reset all tasks
- Use keyboard shortcut Enter to quickly add tasks
- Tasks are automatically saved, no need to manually save
- Use the filter buttons to focus on what's important

## Future Enhancements

Potential improvements for future versions:
- Task categories/tags
- Recurring tasks
- Task editing capability
- Search functionality
- Dark mode theme
- Export/import tasks
- Sync across devices (cloud storage)
- Notifications and reminders
