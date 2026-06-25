// Grab the elements from the DOM
const imageInput = document.getElementById('imageInput');
const preview = document.getElementById('preview');
const saveBtn = document.getElementById('saveBtn');

// This variable will hold the base64 data of the image
let currentImageUrl = '';

// 1. Listen for when the user selects a file
imageInput.addEventListener('change', function(event) {
    const file = event.target.files[0];
    
    if (file) {
        const reader = new FileReader();
        
        // When the file is fully read...
        reader.onload = function(e) {
            currentImageUrl = e.target.result; // Get the image data URL
            preview.src = currentImageUrl;     // Set it as the image source
            
            // Show the image and the save button
            preview.style.display = 'block';
            saveBtn.style.display = 'inline-block';
        };
        
        // Read the file as a data URL (base64 string)
        reader.readAsDataURL(file);
    }
});

// 2. Listen for when the user clicks the save button
saveBtn.addEventListener('click', function() {
    if (currentImageUrl) {
        // Create a temporary anchor element
        const downloadLink = document.createElement('a');
        
        // Set the href to the image data
        downloadLink.href = currentImageUrl;
        
        // Set the download attribute with a default file name
        downloadLink.download = 'my-saved-image.png'; 
        
        // Append the link to the body, click it, and remove it
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
    }
});