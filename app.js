document.addEventListener("DOMContentLoaded", function () {

    const button = document.getElementById("postBtn");
    const input = document.getElementById("messageInput");
    const outputBox = document.getElementById("outputBox");

    button.addEventListener("click", function () {

        const message = input.value;

        if (message.trim() === "") {
            alert("Please enter a message!");
            return;
        }

        
        const post = document.createElement("div");
        post.classList.add("post");

        post.textContent = message;

        
        outputBox.appendChild(post);

        
        input.value = "";
    });

});