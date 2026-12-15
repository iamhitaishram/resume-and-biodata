$(function(){
  // Mobile menu
  $('#menu-btn').on('click',function(){
    var open=$('#menu').toggleClass('open').hasClass('open');
    $(this).attr('aria-expanded',open);
  });
  // Dark mode (remembered between pages)
  try{if(localStorage.getItem('theme')==='dark')$('body').addClass('dark');}catch(e){}
  $('#theme').on('click',function(){
    $('body').toggleClass('dark');
    try{localStorage.setItem('theme',$('body').hasClass('dark')?'dark':'light');}catch(e){}
  });
  // Animate skill bars
  setTimeout(function(){$('.bar i').each(function(){$(this).css('width',$(this).data('level')+'%');});},200);
  // Print / save as PDF
  $('#print').on('click',function(){window.print();});
  // Footer year
  $('#year').text(new Date().getFullYear());
  // Contact form validation
  $('#contact-form').on('submit',function(e){
    e.preventDefault();var ok=true;$('.err').text('');
    var n=$('#name').val().trim(),m=$('#email').val().trim(),t=$('#text').val().trim();
    if(n.length<2){$('#e-name').text('Enter your name.');ok=false;}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)){$('#e-email').text('Enter a valid email address.');ok=false;}
    if(t.length<10){$('#e-text').text('Write at least 10 characters.');ok=false;}
    if(ok){$('#msg').text('Thanks, '+n+'. Your message is ready to send.');this.reset();}
  });
});
