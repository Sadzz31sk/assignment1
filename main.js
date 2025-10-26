$(function(){
// set year in footers
const year = new Date().getFullYear();
$('#year,#year2,#year3,#year4,#year5').text(year);


// mobile nav toggle
$('.nav-toggle').on('click', function(){
$('.site-nav').slideToggle(200);
});


// smooth scroll for anchors
$('a[href^="#"]').on('click', function(e){
const target = $(this.hash);
if(target.length){
e.preventDefault();
$('html,body').animate({scrollTop: target.offset().top - 60}, 400);
}
});


// basic contact-form client-side validation
$('#contactForm').on('submit', function(e){
e.preventDefault();
const name = $(this).find('[name=name]').val().trim();
const email = $(this).find('[name=email]').val().trim();
const message = $(this).find('[name=message]').val().trim();
if(!name || !email || !message){
alert('Please fill all fields before sending.');
return;
}
// This demo doesn't actually send data. Provide instructions in README to wire up Formspree / Netlify Forms.
alert('Thanks, '+name+' — this example site does not actually send messages. Replace the form action with your endpoint to enable sending.');
});
});
