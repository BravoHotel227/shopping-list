# Welcome to your CDK TypeScript project

This is a blank project for CDK development with TypeScript.

The `cdk.json` file tells the CDK Toolkit how to execute your app.

## Useful commands

* `npm run build`   compile typescript to js
* `npm run watch`   watch for changes and compile
* `npm run test`    perform the jest unit tests
* `npx cdk deploy`  deploy this stack to your default AWS account/region
* `npx cdk diff`    compare deployed stack with current state
* `npx cdk synth`   emits the synthesized CloudFormation template

# Shopping List App

A simple, modern shopping list application built with vanilla JavaScript and Tailwind CSS v4.

## Features

- ✅ **Add Items**: Add new items to your shopping list
- ✅ **Remove Items**: Remove individual items from the list
- ✅ **Toggle Completion**: Mark items as completed/incomplete
- ✅ **Save Lists**: Save your current list as a preset for future use
- ✅ **Load Lists**: Load previously saved lists
- ✅ **Clear All**: Clear the entire shopping list
- ✅ **Local Storage**: Automatic persistence of your lists
- ✅ **Mobile Friendly**: Responsive design that works on all devices
- ✅ **Modern UI**: Clean, intuitive interface with smooth animations

## Tech Stack

- **HTML5**: Semantic markup structure
- **JavaScript (ES6+)**: Vanilla JS with modern features
- **Tailwind CSS v4**: Utility-first CSS framework
- **Local Storage**: Browser-based data persistence

## Color Scheme

The app uses a carefully selected color palette:
- **Primary**: `#505B40` (Dark Green)
- **Secondary**: `#B66C48` (Rust Orange)
- **Background**: `#E8DACB` (Cream)
- **Accent 1**: `#9BA187` (Sage Green)
- **Accent 2**: `#8C421F` (Dark Brown)

## Getting Started

1. **Clone or download** the project files
2. **Open `index.html`** in your web browser
3. **Start using** the app immediately!

No build process or dependencies to install - it's ready to use right away.

## How to Use

### Adding Items
1. Type an item name in the input field
2. Press Enter or click "Add Item"
3. The item appears in your shopping list

### Managing Items
- **Complete an item**: Click the checkbox next to the item
- **Remove an item**: Click the trash icon on the right
- **Clear all items**: Use the "Clear All" button

### Saving Lists
1. Add items to your shopping list
2. Click "Save List"
3. Enter a name for your list
4. Your list is now saved for future use

### Loading Saved Lists
1. Click "Load List"
2. Choose from your saved lists
3. Your selected list will replace the current one

## File Structure

```
shopping-list/
├── index.html          # Main HTML file
├── app.js             # JavaScript functionality
├── README.md          # This documentation
└── project-context.md # Project requirements
```

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Local Storage

The app automatically saves:
- **Current shopping list**: Persists between browser sessions
- **Saved preset lists**: Multiple named lists you can reuse

Data is stored locally in your browser and won't be lost when you close the tab.

## Customization

The app is built with Tailwind CSS v4, making it easy to customize:
- Colors are defined in the HTML file's Tailwind config
- Layout and spacing use Tailwind utility classes
- Responsive design is built-in

## Future Enhancements

Potential features that could be added:
- Categories for items
- Priority levels
- Sharing lists
- Export/import functionality
- Dark mode toggle

## License

This project is open source and available under the MIT License.

---

**Enjoy your organized shopping experience!** 🛒✨
