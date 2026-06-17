jQuery(window).bind("pageshow", function(event) { //fix safari bug backward/forwards cache  needed for page transitions
    if (event.originalEvent.persisted) {
        window.location.reload() 
    }
})



function popupNewsletter(event) {
	//event.preventDefault();
	jQuery('#footer .footerConnect').addClass('popupMode');
}



function stickyHeader() { 
	console.log(document.body.scrollTop);
  if (document.body.scrollTop > 40 || document.documentElement.scrollTop > 40) {
	  jQuery('header.site-header').addClass('stickyHeader');
  } else {
	  jQuery('header.site-header').removeClass('stickyHeader');
  }
}



var tween;
function moveWave() { 
	$sectionTop = jQuery('.sectionTop');
	
	$wave = jQuery('.sectionTopWave');
	var waveWidth = $wave.outerWidth(); 
	var windowWidth = jQuery(window).width();
	var leftMost = -(waveWidth - windowWidth);
	if (typeof tween !== 'undefined') {
        tween.vars.x = leftMost < 0 ? leftMost : 0;
	    tween.invalidate();
	} else {		
		tween = TweenMax.fromTo($wave, 1, {x: 0}, {x: leftMost < 0 ? leftMost : 0, ease: 'linear', immediateRender:false });
	   // var scrollController = new ScrollMagic.Controller();
	    var waveScene = new ScrollMagic.Scene({
			triggerElement: jQuery('#updates'),
			triggerHook: .5,
			offset: '400%',
			duration: '100%'
		})
		.setTween(tween)//.addIndicators()
		.addTo(ctrl);
	}
}


/*
var tweenTop;
function moveWaveTop() {
	var $waveTop = jQuery('.sectionTopWaveTop');
	var waveTopWidth = $waveTop.outerWidth(); 
	var windowWidth = jQuery(window).width();
	var leftMost = -(waveTopWidth - windowWidth);
	if (typeof tweenTop !== 'undefined') {
        tweenTop.vars.x = leftMost < 0 ? leftMost : 0;
	    tweenTop.invalidate();
	} else {		
		tweenTop = TweenMax.fromTo($waveTop, 1, {x: 0}, {x: leftMost < 0 ? leftMost : 0, ease: 'linear', immediateRender: false });
	  // var scrollController = new ScrollMagic.Controller();
	    var waveTopScene = new ScrollMagic.Scene({
			triggerElement: jQuery('.sectionTop'),
			triggerHook: .9,
			//offset: '100%',
			duration: '99%'
		})//.addIndicators({name: "topWave"})
		.setTween(tweenTop).addTo(ctrl);
	}
}
	*/

if (jQuery('.parallax').length) {
		$parallax = jQuery('.parallax');

		var introTl = new TimelineMax();

		introTl
			.to($parallax, .7, {y: '-20%', ease:Power1.easeOut}, '-=0.2')

		var slideParallaxScene = new ScrollMagic.Scene({
			triggerElement: $parallax.parent(),
			triggerHook: 0.1,
			duration: "100%"
		})
		.setTween(introTl)
		.addTo(ctrl);

	}
		


function setCalloutContainerHeight() {
	if ( jQuery('.calloutContainer').length && jQuery(window).width()>767 ) {
		var maxHeight = 0;

		jQuery("div.calloutContainer").each(function(){
			if (jQuery(this).height() > maxHeight) { maxHeight =jQuery(this).innerHeight(); }
		});

		jQuery("div.calloutContainer").height(maxHeight);
	}
}



var ctrl = new ScrollMagic.Controller();

jQuery(document).ready(function($) {
	
	
	jQuery('.footerConnect').on('click', '.footerConnectPopupClose', function() {
		jQuery('.footerConnect').animate({'opacity': 0}, function() {
			jQuery('.footerConnect').fadeOut('fast', function() { jQuery(this).removeClass('popupMode')});
			//jQuery('.footerConnect').delay(2000).fadeIn('fast', function() { jQuery(this).animate({'opacity': 1}); })
		})
		
	})
	
	$('#globalDonateButton').on('click', function(e) {
		//e.preventDefault();
		//openPopModal();
	})
	
	if ( $('#neon-pop-all-mask').length) {
		$(document).on("click", '#neon-pop-all-mask', function() {
			closePopModal();
		})
	}
	
	if ( jQuery('#slideshow').length) {
		
		jQuery('.carousel').flickity({
			"cellAlign": "center", 
			"wrapAround": true, 
			"imagesLoaded":true,
			"adaptiveHeight": true,
			"autoPlay": 6000,
			"fade": true,
			"arrowShape": { x0: 10, x1: 60, y1: 50, x2: 60, y2: 45, x3: 15} 
		})
	}
	//jQuery('#mce-EMAIL').focus();
	jQuery('form#mc-embedded-subscribe-form input[type="submit"]').on('click', function ( event ) {
		if ( event ) event.preventDefault();
		mailchimpSignup( jQuery('form#mc-embedded-subscribe-form'), jQuery('.subMessagesubscriptionFormFooter') ); 
    });
	
	
   
	jQuery('.footerConnect').each(function () {
    var currentScreen = this;
    new ScrollMagic.Scene({ triggerElement: currentScreen, triggerHook: .9 })
        .on('start', function () {
		jQuery('#mce-EMAIL').focus();
        })//.addIndicators()
		.addTo(ctrl);
	});
	
	
	if ($('#homeHeroBanner').length) {
			$('#homeHeroBanner').each(function() { // the containers for all your galleries
				$(this).magnificPopup({
					delegate: 'a.magnific-popup', // the selector for gallery item
					type:'iframe',
					fixedContentPos: true,
					closeBtnInside: false,
					closeMarkup: '<button title="%title%" class="mfp-close" ><svg id="Capa_1" data-name="Capa 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 290.6 290.93"><defs><style>.cls-1{fill:none;}.cls-2{fill:#221432;stroke:#221432;}.cls-2,.cls-3{stroke-miterlimit:10;}.cls-3{stroke:#221432;stroke-width:14px;}</style></defs><path class="cls-1" d="M8.73-3.34h.55" transform="translate(-8.73 3.34)"/><line class="cls-1" x1="363.18" y1="284.41" x2="363.18" y2="284.41"/><path class="cls-2" d="M296.41,288.15" transform="translate(-8.73 3.34)"/><path class="cls-2" d="M10.92,2.66" transform="translate(-8.73 3.34)"/><line class="cls-3" x1="7.64" y1="290.23" x2="289.89" y2="7.97"/><line class="cls-3" x1="289.89" y1="289.87" x2="7.64" y2="7.62"/></svg></button>',
					gallery: {
						enabled: false
					}
				});
			});
	}
	
		
		if ($('.teamMembers').length) {
			$('#staff.teamMembers').each(function() { // the containers for all your galleries
				$(this).magnificPopup({
					delegate: 'a.magnificPopup', // the selector for gallery item
					type:'inline',
					fixedContentPos: true,
					closeBtnInside: false,
					closeMarkup: '<button title="%title%" class="mfp-close" ><svg id="Capa_1" data-name="Capa 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 290.6 290.93"><defs><style>.cls-1{fill:none;}.cls-2{fill:#221432;stroke:#221432;}.cls-2,.cls-3{stroke-miterlimit:10;}.cls-3{stroke:#221432;stroke-width:14px;}</style></defs><path class="cls-1" d="M8.73-3.34h.55" transform="translate(-8.73 3.34)"/><line class="cls-1" x1="363.18" y1="284.41" x2="363.18" y2="284.41"/><path class="cls-2" d="M296.41,288.15" transform="translate(-8.73 3.34)"/><path class="cls-2" d="M10.92,2.66" transform="translate(-8.73 3.34)"/><line class="cls-3" x1="7.64" y1="290.23" x2="289.89" y2="7.97"/><line class="cls-3" x1="289.89" y1="289.87" x2="7.64" y2="7.62"/></svg></button>',
					gallery: {
						enabled: true
					}
				});
			});
			
			$('#board.teamMembers').each(function() { // the containers for all your galleries
				$(this).magnificPopup({
					delegate: 'a.magnificPopup', // the selector for gallery item
					type:'inline',
					fixedContentPos: true,
					closeBtnInside: false,
					closeMarkup: '<button title="%title%" class="mfp-close" ><svg id="Capa_1" data-name="Capa 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 290.6 290.93"><defs><style>.cls-1{fill:none;}.cls-2{fill:#221432;stroke:#221432;}.cls-2,.cls-3{stroke-miterlimit:10;}.cls-3{stroke:#221432;stroke-width:14px;}</style></defs><path class="cls-1" d="M8.73-3.34h.55" transform="translate(-8.73 3.34)"/><line class="cls-1" x1="363.18" y1="284.41" x2="363.18" y2="284.41"/><path class="cls-2" d="M296.41,288.15" transform="translate(-8.73 3.34)"/><path class="cls-2" d="M10.92,2.66" transform="translate(-8.73 3.34)"/><line class="cls-3" x1="7.64" y1="290.23" x2="289.89" y2="7.97"/><line class="cls-3" x1="289.89" y1="289.87" x2="7.64" y2="7.62"/></svg></button>',
					gallery: {
						enabled: true
					}
				});
			});
			
			
			$('.teamMembers.flexible').each(function() { // the containers for all your galleries
				$(this).magnificPopup({
					delegate: 'a.magnificPopup', // the selector for gallery item
					type:'inline',
					fixedContentPos: true,
					closeBtnInside: false,
					closeMarkup: '<button title="%title%" class="mfp-close" ><svg id="Capa_1" data-name="Capa 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 290.6 290.93"><defs><style>.cls-1{fill:none;}.cls-2{fill:#221432;stroke:#221432;}.cls-2,.cls-3{stroke-miterlimit:10;}.cls-3{stroke:#221432;stroke-width:14px;}</style></defs><path class="cls-1" d="M8.73-3.34h.55" transform="translate(-8.73 3.34)"/><line class="cls-1" x1="363.18" y1="284.41" x2="363.18" y2="284.41"/><path class="cls-2" d="M296.41,288.15" transform="translate(-8.73 3.34)"/><path class="cls-2" d="M10.92,2.66" transform="translate(-8.73 3.34)"/><line class="cls-3" x1="7.64" y1="290.23" x2="289.89" y2="7.97"/><line class="cls-3" x1="289.89" y1="289.87" x2="7.64" y2="7.62"/></svg></button>',
					gallery: {
						enabled: true
					}
				});
			});
			
		}
	
		if ( $('.winnerVideo').length) {
			$('a.winnerVideo').magnificPopup({
				type:'iframe',
				fixedContentPos: true,
				closeBtnInside: false,
				closeMarkup: '<button title="%title%" class="mfp-close" ><svg id="Capa_1" data-name="Capa 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 290.6 290.93"><defs><style>.cls-1{fill:none;}.cls-2{fill:#221432;stroke:#221432;}.cls-2,.cls-3{stroke-miterlimit:10;}.cls-3{stroke:#221432;stroke-width:14px;}</style></defs><path class="cls-1" d="M8.73-3.34h.55" transform="translate(-8.73 3.34)"/><line class="cls-1" x1="363.18" y1="284.41" x2="363.18" y2="284.41"/><path class="cls-2" d="M296.41,288.15" transform="translate(-8.73 3.34)"/><path class="cls-2" d="M10.92,2.66" transform="translate(-8.73 3.34)"/><line class="cls-3" x1="7.64" y1="290.23" x2="289.89" y2="7.97"/><line class="cls-3" x1="289.89" y1="289.87" x2="7.64" y2="7.62"/></svg></button>'

			});
		}
	
	
	
	
	if (jQuery('.expander').length) {
		
		jQuery('.expander').on('click', function() {
			$this = jQuery(this);
			$text = $this.next('.collapser');
			$current = $this.siblings('div.collapser.expanded');
			
			if ($text.hasClass('collapsed')) { 
				$current.slideUp(function() {jQuery(this).removeClass('expanded').addClass('collapsed')});
				jQuery('span.expanded', $this.siblings('.expander')).removeClass('expanded').addClass('collapsed');

				jQuery('span.collapsed', $this).removeClass('collapsed').addClass('expanded');
				$text.removeClass('collapsed').addClass('expanded').slideDown()
			}
			//$text.css({'height':$this.next('div.collapsed').outerHeight()}).slideDown().removeClass('collapsed').addClass('expanded');
			
		})
	}
	
	if (jQuery('.readMore').length) {
		$('.readMore').on('click', function() {
			$(this).animate({'opacity':'0'});
			$('.readMoreText').slideDown();
		})
		
		$('.less').on('click', function() {
			$('.readMoreText').slideUp()
			$('.readMore').animate({'opacity':'1'});
		})
	}
	
	
	
	if ( $('.tab').length) {
		
		$('.tab:not(.flexible)').on('click', function(event) {
			$teamHeader = $(this).parents('#teamHeader');
			$teamID = $teamHeader.parents('.teamID');
			$('.tab', $teamHeader).removeClass('on');
			$this = $(this);
			var content = $(this).data('tab');
			var $target = $('#' + content);
			$this.addClass('on');
  			$('.teamMembers', $teamID).not($target).fadeOut(function() {
				$target.fadeIn();
			});
		})
		
	}
	

	$(".circle").each(function(i) {
		var ele = $(this);
		var tl = new TimelineMax().from(ele, 0.75, { delay: i*.1, opacity: 0, ease: 'power1.out' });
	  
		new ScrollMagic.Scene({ triggerElement: this, triggerHook: 0.9 })
		.setClassToggle(".circle", "animating") // add class toggle
		.setTween(tl)
    	.addTo(ctrl);
	});
	
	
	/* re-usable scrolling animation using scrollmagic with GSAP 
	 * 	this loops through all elements with class fadeUp */
	
	$(".fadeUp").each(function(i) {
		var ele = $(this);
		var tl = new TimelineMax().from(ele, 0.75, { opacity: 0, yPercent: 40, ease: 'power1.out' });
	  
		new ScrollMagic.Scene({ triggerElement: this, triggerHook: 0.85 })
		.setTween(tl)
    	.addTo(ctrl);
	});
	

	$(".scaleIn").each(function(i) {
	  var ele = $(this);
	  var tl = new TimelineMax().from(ele, .6, { scaleX:.65, scaleY:.65, opacity: 0, ease: "power1.out"});
	  
	  new ScrollMagic.Scene({ triggerElement: this, triggerHook: 0.92 })
	   .setTween(tl)
    	.addTo(ctrl);
	});
	
	$(".scaleInStaggered").each(function(i) {
	  var ele = $(this);
	  var tl = new TimelineMax().from(ele, .6, {delay: i*.1, scaleX:.65, scaleY:.65, opacity: 0, ease: "power1.out"});
	  
	  new ScrollMagic.Scene({ triggerElement: this, triggerHook: 0.92 })
	   .setTween(tl)
    	.addTo(ctrl);
	});
	
	$(".scaleInDelayed").each(function(i) {
	  var ele = $(this);
	  var tl = new TimelineMax().from(ele, .6, { delay: .5, scaleX:.65, scaleY:.65, ease: "power1.out"});
	  
	  new ScrollMagic.Scene({ triggerElement: this, triggerHook: 0.92 })
	   .setTween(tl)
    	.addTo(ctrl);
	});
	
	$(".fadeIn").each(function(i) {
	  var ele = $(this);
	  var tl = new TimelineMax().from(ele, .96, { opacity: 0, ease: "power1.out"});
	  
	  new ScrollMagic.Scene({ triggerElement: this, triggerHook: 0.92 })
	   .setTween(tl)
    	.addTo(ctrl);
	});	
	
	$(".fadeInDelayed").each(function(i) {
	  var ele = $(this);
		var animationDuration= ( $(window).height() / 1000 ); //experiment around the fact that shorter windows require faster  delay and duration than taller windows
		console.log(animationDuration);
	  var tl = new TimelineMax().from(ele, animationDuration, { delay: .5, opacity: 0, ease: "power2.in"});
	  
	  new ScrollMagic.Scene({ triggerElement: this, triggerHook: 0.80 })
	   .setTween(tl)
    	.addTo(ctrl);
	});
	
	
	$(".fadeInStaggered").each(function(i) {
	  var ele = $(this);
	  var tl = new TimelineMax().from(ele, .6, {delay: i*.1, opacity: 0, ease: "power1.out"});
	  
	  new ScrollMagic.Scene({ triggerElement: this, triggerHook: 0.92 })
	   .setTween(tl)
    	.addTo(ctrl);
	});
	
	$(".staggeredFadeUp").each(function(i) {
	  var ele = $(this);
	  var tl = new TimelineMax().from(ele, .2, {delay: i*.1, opacity: 0, yPercent: 20, ease: 'fadeInBounce' });
	  new ScrollMagic.Scene({ triggerElement: this, triggerHook: 0.85 })
	   .setTween(tl)
    	.addTo(ctrl);
	});
	
	
	
	
	
	$('.site-credits-link').on('click', function(e) {
      e.preventDefault();
      $('.site-credits').slideToggle();
		$('html, body').animate({ scrollTop: $(document).height() }, 'slow');
    })
	
	
	$('.menu-item a, a.menu-item, a.internal, a[target!="_blank"]:not(.external)').on('click', function(e) {
		e.preventDefault();
	
		if (jQuery(this).data('href')) { $href = jQuery(this).data('href'); } 
			else { $href=jQuery(this).attr('href'); }
		
		if ($href!='#') {
			jQuery('#sequence, #primary').animate({  'opacity':'0', 'margin-top':'10%'}, function() {
				window.location.href=$href;
			});
			
		}
	})
	
})



jQuery(window).on('load', function() {
	
	if (jQuery('.sectionTopWave').length ) moveWave();
	/* if (jQuery('.sectionTopWaveTop').length ) moveWaveTop(); */
	if (jQuery('.calloutContainer').length ) setCalloutContainerHeight();
	
	jQuery('#hero, #primary').animate({'opacity': '1'})
	
	if (jQuery('.carousel').length) {
		
		jQuery('.carousel').flickity({
			"adaptiveHeight": true,
			"lazyLoad": true,
			"cellAlign": 'center',
  			"contain": true,
			"wrapAround": true,
			"autoPlay": true,
			"arrowShape": 'M 10,50 L 60,100 L 60,95 L 15,50  L 60,5 L 60,0 Z'
		});
		
	}
	
})


window.onscroll = function() {
	stickyHeader()
};

var idWave, idTopWave, idResizeCallout;
jQuery(window).resize(function() {
	if (jQuery('.sectionTopWaveTop').length ) {
		clearTimeout(idWave);
    	idWave = setTimeout(moveWave, 500);
	}
	
	if (jQuery('.sectionTopWaveTop').length) {
		clearTimeout(idTopWave);
    	idTopWave = setTimeout(moveWaveTop, 500);
	}
	
	if (jQuery('.calloutContainer').length ) {
		clearTimeout(idResizeCallout);
    	idResizeCallout = setTimeout(setCalloutContainerHeight, 500);
	}
})







/* neon popup */
if (typeof popButtonClearly === "undefined") {
			//document.write(`<link href="https://womeninfilm.app.neoncrm.com/nx/portal-static/component/fontawesome-pro/css/all.min.css" rel="stylesheet">`);
			}
			if (typeof popButtonClearly === "undefined") {
			//document.write(``);

			}
			//document.write(`<button id="neon-pop-button25d677f015ef43c5811af1a37d5fe76c" onclick="openPopModal25d677f015ef43c5811af1a37d5fe76c()" style="min-height: 44px;font-family:Roboto,sans-serif;font-weight: 500;font-size: 18px;font-style: normal;min-width: 140px;background-color:rgba(214, 255, 51, 1);border: none;color:#222222;"><i class="" style="cursor: pointer; margin-right: 8px;"></i> Donate Now</button>`);
			//
			 function openPopModal() {
				 document.getElementById("pop-close").style.color = 'rgba(34, 20, 50, 1)';
				 let neonPopModalContainer = document.getElementById("neon-iframe-container");
				 let iframe = document.createElement('iframe');
				 iframe.id = 'neon-pop-modal'
				 iframe.src = 'https://womeninfilm.app.neoncrm.com/forms/50th?hideTheme=1'
				 iframe.width = '420px'
				 const clientHeight = window.innerHeight
				 iframe.height = clientHeight * 0.8 + 'px'
				 iframe.frameBorder = '0'
				 iframe.scrolling = 'auto'
				 iframe.onload = function postDomainUrl() {
					 let url = 'https://' + location.hostname
					 this.contentWindow.postMessage(url, 'https://womeninfilm.app.neoncrm.com')
				 }
				 neonPopModalContainer.appendChild(iframe);
				 document.getElementById("neon-pop-all-mask").style.display = "flex";
			 }
			function closePopModal () {
				document.getElementById("neon-pop-all-mask").style.display = "none";
				let iframe = document.getElementById('neon-pop-modal');
				iframe.remove();
			}

			if (typeof popButtonClearly === "undefined") {
							window.addEventListener('message', function(e) {
								try {
									if (e.data.target === 'closeModal') {
										if (e.data.data) {
											setTimeout(function() {
												closePopModal();
											},5000)
										}            
									} else if(e.data.target === 'closeLoginModal'){
										if (!e.data.data) {
											 document.getElementById('pop-close').style.display = 'none';
										} else {
											document.getElementById('pop-close').style.display = '';
										}
								   }
								} catch(ignore) {
								}
							});
			}
						   function initPopModal() {
							   let node1 = document.createElement("div")
							   node1.id = 'pop-close'
							   node1.setAttribute("class","title-close")
							   node1.addEventListener("click",function closePopModal(){
								   document.getElementById("neon-pop-all-mask").style.display = "none";
								   let iframe = document.getElementById('neon-pop-modal');
								   iframe.remove();
							   });
							   let icon = document.createElement("i")
							   icon.setAttribute("class","fal fa-times icon-close")
							   node1.appendChild(icon)
							   let node2 = document.createElement("div")
							   node2.id = 'neon-iframe-container'
							   let node3 = document.createElement("div")
							   node3.setAttribute("class","neon-show-iframe")
							   node3.appendChild(node1)
							   node3.appendChild(node2)
							   let node4 = document.createElement("div")
							   node4.setAttribute("class","neon-show-content")
							   node4.appendChild(node3)
							   let node5 = document.createElement("div")
							   node5.id = "neon-pop-dialog"
							   node5.setAttribute("class","neon-pop-dialog")
							   node5.appendChild(node4)
							   let node6 = document.createElement("div")
							   node6.id = "neon-pop-all-mask"
							   node6.setAttribute("class","neon-pop-all-mask neon-show-pop")
							   node6.appendChild(node5)
							   document.body.appendChild(node6)
						   }

						   function destroyPopModal() {
							   try {
									 document.getElementById("neon-pop-all-mask").remove();
							   } catch(ignore)  {
							   }
						   }
						   destroyPopModal();
						   initPopModal();
			try {
					popButtonClearly = true;
				} catch(ignore) {
			}