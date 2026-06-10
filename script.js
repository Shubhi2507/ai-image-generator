async function generateImage() {
    const prompt = document.getElementById('prompt').value;
    const outputDiv = document.getElementById('output');

    outputDiv.innerHTML = "<p style='color:blue; font-weight:bold;'>Generating... Please wait</p>";

    try {
        const response = await fetch("http://127.0.0.1:8002/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ prompt })
        });

        const data = await response.json();

        if (data.image_url) {
            outputDiv.innerHTML = `
                <img src="${data.image_url}" alt="Generated Image" style="max-width:100%; border-radius:10px;">
            `;
        } else {
            outputDiv.innerHTML = "<p style='color:red;'>Generation failed.</p>";
        }
    } catch (error) {
        outputDiv.innerHTML = "<p style='color:red;'>Could not connect to backend.</p>";
        console.error(error);
    }
}