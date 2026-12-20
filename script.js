
function copyAddress() {
  const address = document.getElementById("address").textContent;
  const port = document.getElementById("port").textContent;

  navigator.clipboard.writeText(address + ":" + port)
    .then(() => {
      document.getElementById("message").textContent =
        "Server address copied!";
    })
    .catch(() => {
      document.getElementById("message").textContent =
        "Could not copy. Please copy it manually.";
    });
}
