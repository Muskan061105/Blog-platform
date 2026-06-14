function addPost(){

    let title = document.getElementById("title").value;
    let content = document.getElementById("content").value;

    if(title === "" || content === ""){
        alert("Please fill all fields");
        return;
    }

    let posts = document.getElementById("posts");

    let post = document.createElement("div");
    post.classList.add("post");

    post.innerHTML = `
        <h2>${title}</h2>
        <p>${content}</p>
        <button class="delete-btn" onclick="deletePost(this)">Delete</button>
    `;

    posts.prepend(post);

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
}

function deletePost(button){
    button.parentElement.remove();
}