
$(function(){

  // ── NAVIGATION ────────────────────────────
  function navigateTo(section){
    $('.content-section').removeClass('active-section');
    $('#section-'+section).addClass('active-section');
    $('#navLinks .nav-link').removeClass('active-link');
    $(`#navLinks .nav-link[data-section="${section}"]`).addClass('active-link');
    $('html,body').animate({scrollTop:$('#mainContent').offset().top-78},380);
    if($('#navCol').hasClass('show'))$('#navCol').collapse('hide');
    window.location.hash=section;
  }
  window.navigateTo=navigateTo;

  $('#navLinks').on('click','.nav-link',function(e){e.preventDefault();navigateTo($(this).data('section'));});
  $('.navbar-brand').on('click',function(e){e.preventDefault();navigateTo('home');});
  $('[data-section]').not('.nav-link').not('.navbar-brand').on('click',function(e){
    e.preventDefault();var s=$(this).data('section');if(s)navigateTo(s);
  });
  $('.footer').on('click','a[data-section]',function(e){e.preventDefault();navigateTo($(this).data('section'));});

  var hash=window.location.hash.replace('#','');
  if(hash&&$('#section-'+hash).length)navigateTo(hash);

  // ── NAVBAR SCROLL ─────────────────────────
  $(window).on('scroll',function(){
    $('#mainNav').toggleClass('scrolled',$(this).scrollTop()>50);
    $('#backToTop').toggleClass('visible',$(this).scrollTop()>500);
  });
  $('#backToTop').on('click',function(){$('html,body').animate({scrollTop:0},500);});

  // ── SWAP HELPER ───────────────────────────
  window.swap=function(a,b){
    var fa=$('#'+a).val(),fb=$('#'+b).val();
    $('#'+a).val(fb);$('#'+b).val(fa);
  };

  // ── LENGTH ────────────────────────────────
  var LEN={inches:0.0254,feet:0.3048,yards:0.9144,miles:1609.344,mm:0.001,cm:0.01,meters:1,km:1000};
  window.convertLength=function(){
    var v=parseFloat($('#lenVal').val()),f=$('#lenFrom').val(),t=$('#lenTo').val();
    if(isNaN(v)){$('#lenResult').removeClass('has-result').html('<span class="result-error"><i class="fa-solid fa-triangle-exclamation me-1"></i>Please enter a valid number.</span>');return;}
    var res=v*LEN[f]/LEN[t];
    var fl=$('#lenFrom option:selected').text(),tl=$('#lenTo option:selected').text();
    $('#lenResult').addClass('has-result').html(fmt(v)+' '+fl+' = <strong>'+fmt(res)+' '+tl+'</strong>');
  };

  // ── AREA ──────────────────────────────────
  var AREA={sqInches:6.4516e-4,sqFeet:0.092903,sqYards:0.836127,acres:4046.86,sqMiles:2589988.11,sqMM:0.000001,sqMeters:1,hectares:10000,sqKM:1000000};
  window.convertArea=function(){
    var v=parseFloat($('#areaVal').val()),f=$('#areaFrom').val(),t=$('#areaTo').val();
    if(isNaN(v)){$('#areaResult').removeClass('has-result').html('<span class="result-error"><i class="fa-solid fa-triangle-exclamation me-1"></i>Please enter a valid number.</span>');return;}
    var res=v*AREA[f]/AREA[t];
    var fl=$('#areaFrom option:selected').text(),tl=$('#areaTo option:selected').text();
    $('#areaResult').addClass('has-result').html(fmt(v)+' '+fl+' = <strong>'+fmt(res)+' '+tl+'</strong>');
  };

  // ── VOLUME ────────────────────────────────
  var VOL={flOz:0.0295735,cups:0.236588,pints:0.473176,quarts:0.946353,gallons:3.78541,ml:0.001,liters:1,cubicFt:28.3168,cubicYd:764.555,cubicM:1000};
  window.convertVolume=function(){
    var v=parseFloat($('#volVal').val()),f=$('#volFrom').val(),t=$('#volTo').val();
    if(isNaN(v)){$('#volResult').removeClass('has-result').html('<span class="result-error"><i class="fa-solid fa-triangle-exclamation me-1"></i>Please enter a valid number.</span>');return;}
    var res=v*VOL[f]/VOL[t];
    var fl=$('#volFrom option:selected').text(),tl=$('#volTo option:selected').text();
    $('#volResult').addClass('has-result').html(fmt(v)+' '+fl+' = <strong>'+fmt(res)+' '+tl+'</strong>');
  };

  // ── MASS ──────────────────────────────────
  var MASS={mg:0.000001,grams:0.001,kg:1,metricTon:1000,ounces:0.0283495,pounds:0.453592,shortTon:907.185,longTon:1016.05};
  window.convertMass=function(){
    var v=parseFloat($('#massVal').val()),f=$('#massFrom').val(),t=$('#massTo').val();
    if(isNaN(v)){$('#massResult').removeClass('has-result').html('<span class="result-error"><i class="fa-solid fa-triangle-exclamation me-1"></i>Please enter a valid number.</span>');return;}
    var res=v*MASS[f]/MASS[t];
    var fl=$('#massFrom option:selected').text(),tl=$('#massTo option:selected').text();
    $('#massResult').addClass('has-result').html(fmt(v)+' '+fl+' = <strong>'+fmt(res)+' '+tl+'</strong>');
  };

  // ── TEMPERATURE ───────────────────────────
  function toC(v,f){if(f==='C')return v;if(f==='F')return(v-32)*5/9;return v-273.15;}
  function fromC(c,t){if(t==='C')return c;if(t==='F')return(c*9/5)+32;return c+273.15;}
  window.convertTemp=function(){
    var v=parseFloat($('#tempVal').val()),f=$('#tempFrom').val(),t=$('#tempTo').val();
    if(isNaN(v)){$('#tempResult').removeClass('has-result').html('<span class="result-error"><i class="fa-solid fa-triangle-exclamation me-1"></i>Please enter a valid number.</span>');return;}
    var res=fromC(toC(v,f),t);
    var sym={'C':'°C','F':'°F','K':'K'};
    $('#tempResult').addClass('has-result').html(fmt(v)+sym[f]+' = <strong>'+fmt(res)+sym[t]+'</strong>');
  };

  // ── CURRENCY ──────────────────────────────
  var RATES={USD:1,EUR:0.92,GBP:0.79,PKR:278,INR:83.5,SAR:3.75,AED:3.67,JPY:150,CAD:1.36,AUD:1.54};
  window.convertCurrency=function(){
    var v=parseFloat($('#curVal').val()),f=$('#curFrom').val(),t=$('#curTo').val();
    if(isNaN(v)){$('#curResult').removeClass('has-result').html('<span class="result-error"><i class="fa-solid fa-triangle-exclamation me-1"></i>Please enter a valid number.</span>');return;}
    var usd=v/RATES[f],res=usd*RATES[t];
    var fl=$('#curFrom option:selected').text().split(' — ')[0];
    var tl=$('#curTo option:selected').text().split(' — ')[0];
    $('#curResult').addClass('has-result').html(fmt(v)+' '+fl+' = <strong>'+res.toLocaleString('en-US',{maximumFractionDigits:4})+' '+tl+'</strong>');
  };

  // ── FORMAT NUMBER ─────────────────────────
  function fmt(n){
    if(Math.abs(n)===0)return'0';
    if(Math.abs(n)>=10000)return n.toLocaleString('en-US',{maximumFractionDigits:2});
    if(Math.abs(n)>=1)return parseFloat(n.toFixed(6)).toLocaleString('en-US',{maximumFractionDigits:6});
    return parseFloat(n.toPrecision(6)).toString();
  }

  // ── ENTER KEY ─────────────────────────────
  $('input.form-control-luxe').on('keypress',function(e){
    if(e.which===13){
      var sid=$(this).closest('.content-section').attr('id');
      var map={'section-length':convertLength,'section-area':convertArea,'section-volume':convertVolume,
               'section-mass':convertMass,'section-temperature':convertTemp,'section-currency':convertCurrency};
      if(map[sid])map[sid]();
    }
  });

  console.log('✅ METRON° initialized — Precision in Every Unit');
});
