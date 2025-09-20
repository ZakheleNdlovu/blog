# Dark Mode Blog

A simple, clean, and dynamic single-page blog application with a sleek dark mode interface. This project allows users to create, view, and read blog posts seamlessly. It's built with vanilla HTML, CSS, and JavaScript, focusing on DOM manipulation and local storage for data persistence.

## Features

- **Dark Mode UI**: Aesthetically pleasing dark theme for comfortable reading.
- **Create Posts**: An intuitive form to add new blog posts with a title and content.
- **Dynamic Post Display**: New posts are dynamically added to the main view.
- **Expanded Post View**: Click on a post to read its full content in a dedicated, expanded view.
- **Empty State**: A helpful message is displayed when there are no blog posts yet.
- **Responsive Design**: The layout is designed to work on various screen sizes.

## Project Structure

```
blog/
├── index.html          # The main HTML structure of the application
├── styles/
│   └── style.css       # All styles for the application
└── scripts/
    └── script.js       # JavaScript for all dynamic functionality
```

## How to Use

1.  **Clone the repository or download the files.**
2.  **Open `index.html` in your web browser.**

### Creating a New Post

1.  Click the **"New Post"** button at the top right of the header.
2.  A form will appear. Fill in the **Title** and **Content** for your post.
3.  Click the **"Publish"** button to add your post to the blog.
4.  If you change your mind, click **"Cancel"** to hide the form.

### Reading a Post

1.  On the main screen, you will see a list of all published posts.
2.  Click anywhere on a post's card to open the expanded view.
3.  In the expanded view, you can read the full title and content.
4.  Click the **"Back to Posts"** button or the 'X' icon to return to the main post list.

## Technologies Used

- **HTML5**: For the basic structure and content of the web page.
- **CSS3**: For styling the components, including the dark theme and layout.
- **JavaScript (ES6+)**: For DOM manipulation, event handling, and creating the dynamic behavior of the application.
- **Font Awesome**: For icons used throughout the user interface.

## Future Improvements

- Implement Local Storage to persist posts between browser sessions.
- Add functionality to edit or delete existing posts.
- Introduce a light/dark mode toggle switch.
- Add markdown support for post content.
