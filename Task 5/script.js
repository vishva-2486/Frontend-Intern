const API_BASE_URL = 'https://jsonplaceholder.typicode.com';
const resultsDiv = document.getElementById('results');
const loadingDiv = document.getElementById('loading');
const errorDiv = document.getElementById('error');
function setLoading(isLoading) {
    loadingDiv.style.display = isLoading ? 'block' : 'none';
}
function setError(hasError) {
    errorDiv.style.display = hasError ? 'block' : 'none';
}
function clearResults() {
    resultsDiv.innerHTML = '';
}
async function fetchData(endpoint) {
    setLoading(true);
    setError(false);
    clearResults();
    try {
        const response = await fetch(`${API_BASE_URL}/${endpoint}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setLoading(false);
        return data;
    } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
        setError(true);
        return null;
    }
}
async function fetchPosts() {
    const data = await fetchData('posts');
    if (data && data.length > 0) {
        const posts = data.slice(0, 10);
        posts.forEach(post => {
            const postCard = document.createElement('div');
            postCard.className = 'card';
            postCard.innerHTML = `
                <h3>${post.title}</h3>
                <p>${post.body}</p>
                <div class="meta">Post ID: ${post.id} | User ID: ${post.userId}</div>
            `;
            resultsDiv.appendChild(postCard);
        });
    }
}
async function fetchUsers() {
    const data = await fetchData('users');
    if (data && data.length > 0) {
        data.forEach(user => {
            const userCard = document.createElement('div');
            userCard.className = 'card user-card';
            userCard.innerHTML = `
                <h3>${user.name}</h3>
                <p><strong>Username:</strong> ${user.username}</p>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Phone:</strong> ${user.phone}</p>
                <p><strong>Website:</strong> <a href="http://${user.website}" target="_blank">${user.website}</a></p>
                <p><strong>Company:</strong> ${user.company.name}</p>
                <div class="meta">
                    <strong>Address:</strong> ${user.address.street}, ${user.address.suite}, 
                    ${user.address.city}, ${user.address.zipcode}
                </div>
            `;
            resultsDiv.appendChild(userCard);
        });
    }
}
async function fetchTodos() {
    const data = await fetchData('todos');
    if (data && data.length > 0) {
        const todos = data.slice(0, 10);
        todos.forEach(todo => {
            const todoCard = document.createElement('div');
            todoCard.className = `card todo-card ${todo.completed ? 'completed' : ''}`;
            const statusClass = todo.completed ? 'completed' : 'pending';
            const statusText = todo.completed ? 'Completed' : 'Pending';
            todoCard.innerHTML = `
                <h3>${todo.title}</h3>
                <p><strong>User ID:</strong> ${todo.userId}</p>
                <p><strong>Status:</strong> 
                    <span class="status ${statusClass}">${statusText}</span>
                </p>
                <div class="meta">Todo ID: ${todo.id}</div>
            `;
            resultsDiv.appendChild(todoCard);
        });
    }
}
async function fetchUserPosts() {
    setLoading(true);
    setError(false);
    clearResults();
    try {
        const [users, posts] = await Promise.all([
            fetch(`${API_BASE_URL}/users`).then(res => res.json()),
            fetch(`${API_BASE_URL}/posts`).then(res => res.json())
        ]);
        const userMap = {};
        users.forEach(user => {
            userMap[user.id] = user;
        });
        const recentPosts = posts.slice(0, 10);
        recentPosts.forEach(post => {
            const user = userMap[post.userId];
            const postCard = document.createElement('div');
            postCard.className = 'card';
            postCard.innerHTML = `
                <h3>${post.title}</h3>
                <p>${post.body}</p>
                <div class="meta">
                    <strong>Author:</strong> ${user ? user.name : 'Unknown'} 
                    (${user ? user.email : 'No email'})
                </div>
            `;
            resultsDiv.appendChild(postCard);
        });
        setLoading(false);
    } catch (error) {
        console.error('Error fetching user posts:', error);
        setLoading(false);
        setError(true);
    }
}
async function createPost() {
    setLoading(true);
    setError(false);
    clearResults();
    try {
        const response = await fetch(`${API_BASE_URL}/posts`, {
            method: 'POST',
            body: JSON.stringify({
                title: 'New Post',
                body: 'This is a new post created via API',
                userId: 1
            }),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setLoading(false);
        const postCard = document.createElement('div');
        postCard.className = 'card';
        postCard.innerHTML = `
            <h3>${data.title} (Created)</h3>
            <p>${data.body}</p>
            <div class="meta">Post ID: ${data.id} | User ID: ${data.userId}</div>
        `;
        resultsDiv.appendChild(postCard);
    } catch (error) {
        console.error('Error creating post:', error);
        setLoading(false);
        setError(true);
    }
}
document.addEventListener('DOMContentLoaded', () => {
    fetchPosts();
});
window.fetchPosts = fetchPosts;
window.fetchUsers = fetchUsers;
window.fetchTodos = fetchTodos;