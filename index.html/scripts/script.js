document.addEventListener('DOMContentLoaded', function () {
    // DOM Elements
    const showFormBtn = document.getElementById('show-form-btn');
    const blogForm = document.getElementById('blog-form');
    const cancelBtn = document.getElementById('cancel-btn');
    const publishBtn = document.getElementById('publish-btn');
    const postTitle = document.getElementById('post-title');
    const postContent = document.getElementById('post-content');
    const blogPosts = document.getElementById('blog-posts');
    const emptyState = document.getElementById('empty-state');
    const expandedView = document.getElementById('expanded-view');
    const expandedTitle = document.getElementById('expanded-title');
    const expandedDate = document.getElementById('expanded-date');
    const expandedContent = document.getElementById('expanded-content');
    const closeExpanded = document.getElementById('close-expanded');
    const backBtn = document.getElementById('back-btn');

    // Sample initial blog posts
    let posts = [
        {
            id: 1,
            title: "Welcome to DarkMode Blog",
            content: "This is a sample blog post to demonstrate the dark theme blog application. You can add new posts and delete existing ones. Click on any post to view it in full detail in the expanded view.<br><br>This feature allows for a more immersive reading experience, especially for longer articles. You can include images, formatted text, and other elements in the expanded view that might not fit in the card preview.",
            date: new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            })
        },
        {
            id: 2,
            title: "The Benefits of Dark Theme",
            content: "Dark themes reduce eye strain, conserve battery life on OLED screens, and provide a sleek, modern look for applications and websites.<br><br>Studies have shown that using dark themes in low-light environments can significantly reduce eye fatigue. Additionally, for devices with OLED displays, dark themes can help extend battery life as black pixels are effectively turned off.<br><br>From a design perspective, dark themes allow accent colors to stand out more prominently, creating visually striking interfaces that many users find appealing.",
            date: new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            })
        }
    ];

    // Initialize the blog
    renderPosts();

    // Event Listeners
    showFormBtn.addEventListener('click', function () {
        blogForm.classList.add('active');
    });

    cancelBtn.addEventListener('click', function () {
        blogForm.classList.remove('active');
        clearForm();
    });

    publishBtn.addEventListener('click', function () {
        if (postTitle.value.trim() === '' || postContent.value.trim() === '') {
            alert('Please fill in both title and content fields');
            return;
        }

        addNewPost(postTitle.value, postContent.value);
        clearForm();
        blogForm.classList.remove('active');
    });

    closeExpanded.addEventListener('click', function () {
        expandedView.classList.remove('active');
    });

    backBtn.addEventListener('click', function () {
        expandedView.classList.remove('active');
    });

    // Functions
    function renderPosts() {
        if (posts.length === 0) {
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';
        blogPosts.innerHTML = '';

        posts.forEach(post => {
            const postElement = document.createElement('div');
            postElement.className = 'blog-card';
            postElement.setAttribute('data-id', post.id);
            postElement.innerHTML = `
                        <div class="card-header">
                            <h3 class="card-title">${post.title}</h3>
                            <div class="card-date">
                                <i class="far fa-calendar-alt"></i> ${post.date}
                            </div>
                        </div>
                        <div class="card-body">
                            <p class="card-content">${formatContentPreview(post.content)}</p>
                        </div>
                        <div class="card-footer">
                            <div class="read-more">
                                <i class="fas fa-book-open"></i> Read more
                            </div>
                            <button class="delete-btn" data-id="${post.id}">
                                <i class="fas fa-trash"></i> Delete
                            </button>
                        </div>
                    `;

            blogPosts.appendChild(postElement);
        });

        // Add event listeners to blog cards for expanded view
        document.querySelectorAll('.blog-card').forEach(card => {
            card.addEventListener('click', function (e) {
                // Don't trigger if delete button was clicked
                if (!e.target.classList.contains('delete-btn') &&
                    !e.target.parentElement.classList.contains('delete-btn')) {
                    const id = parseInt(this.getAttribute('data-id'));
                    showExpandedView(id);
                }
            });
        });

        // Add event listeners to delete buttons
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', function (e) {
                e.stopPropagation(); // Prevent triggering the card click event
                const id = parseInt(this.getAttribute('data-id'));
                deletePost(id);
            });
        });
    }

    function formatContentPreview(content) {
        // Remove HTML tags for preview
        const div = document.createElement('div');
        div.innerHTML = content;
        const text = div.textContent || div.innerText || '';

        // Limit to 150 characters
        return text.length > 150 ? text.substring(0, 150) + '...' : text;
    }

    function showExpandedView(id) {
        const post = posts.find(post => post.id === id);
        if (post) {
            expandedTitle.textContent = post.title;
            expandedDate.innerHTML = `<i class="far fa-calendar-alt"></i> ${post.date}`;
            expandedContent.innerHTML = post.content;
            expandedView.classList.add('active');
        }
    }

    function addNewPost(title, content) {
        const newPost = {
            id: posts.length > 0 ? Math.max(...posts.map(post => post.id)) + 1 : 1,
            title: title,
            content: content,
            date: new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            })
        };

        posts.unshift(newPost);
        renderPosts();
    }

    function deletePost(id) {
        if (confirm('Are you sure you want to delete this post?')) {
            posts = posts.filter(post => post.id !== id);
            renderPosts();

            // If we're currently viewing the deleted post in expanded view, close it
            if (expandedView.classList.contains('active') &&
                parseInt(expandedTitle.getAttribute('data-id')) === id) {
                expandedView.classList.remove('active');
            }
        }
    }

    function clearForm() {
        postTitle.value = '';
        postContent.value = '';
    }
});