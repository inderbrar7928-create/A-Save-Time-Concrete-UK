function sendEmail(){
   let parameters = {
    name: document.getElementById("demo-name").value,
    email: document.getElementById("demo-email").value,
    category: document.getElementById("demo-category").value,
    message: document.getElementById("message").value
   }
    emailjs.send("service_vxfbd9v","template_gctzfri",parameters,"3R9SAy3NdaKgniTgQ").then(function(){alert("Message sent successfully!")},function(e){alert("Failed to send message. Please try again later.")})}