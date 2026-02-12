// JavaScript Document

/* ###########
	
	READ AND LEARN, KNOWLEDGE FREES US ALL.
	PLEASE KEEP CREDIT INTACT IF RECYCLING.
	TOBY TREMBATH 2011
	http://twobyte.com
	
	############# */
	
	//var randomnumber=Math.floor(Math.random()*11);
	//where 11 dictates that the random number will fall between 0-10. 
	//To increase the range to, say, 100, simply change 11 to 101 instead.
	
	// requiresjquery effects, timers and shuffle plugins
	//  Various jQuery IE images fixes
	(function($) {
		$.fn.customFadeIn = function(speed, callback) {
				$(this).fadeIn(speed, function() {
						if(jQuery.browser.msie)
								$(this).get(0).style.removeAttribute('filter');
						if(callback != undefined)
								callback();
				});
		};
		
		$.fn.customFadeOut = function(speed, callback) {
				$(this).fadeOut(speed, function() {
						if(jQuery.browser.msie)
								$(this).get(0).style.removeAttribute('filter');
						if(callback != undefined)
								callback();
				});
		};

		$.fn.backgroundPosition = function() {
				var p = $(this).css('background-position');
				if(typeof(p) == 'undefined') return $(this).css('background-position-x') + ' ' + $(this).css('background-position-y');
				else return p;
		};
		  
		$.fn.supersleight = function(settings) {
			// http://allinthehead.com/retro/338/supersleight-jquery-plugin
			settings = jQuery.extend({
				imgs: true,
				backgrounds: true,
				shim: 'images/layout/x.gif',
				apply_positioning: true
			}, settings);
			
			return this.each(function(){
				if (jQuery.browser.msie && parseInt(jQuery.browser.version, 10) < 7 && parseInt(jQuery.browser.version, 10) > 4) {
					jQuery(this).find('*').andSelf().each(function(i,obj) {
						var self = jQuery(obj);
						// background pngs
						if (settings.backgrounds && self.css('background-image').match(/\.png/i) !== null) {
							var bg = self.css('background-image');
							var src = bg.substring(5,bg.length-2);
							var mode = (self.css('background-repeat') == 'no-repeat' ? 'crop' : 'scale');
							var styles = {
								'filter': "progid:DXImageTransform.Microsoft.AlphaImageLoader(src='" + src + "', sizingMethod='" + mode + "')",
								'background-image': 'url('+settings.shim+')'
							};
							self.css(styles);
						};
						// image elements
						if (settings.imgs && self.is('img[src$=png]')){
							var styles = {
								'width': self.width() + 'px',
								'height': self.height() + 'px',
								'filter': "progid:DXImageTransform.Microsoft.AlphaImageLoader(src='" + self.attr('src') + "', sizingMethod='scale')"
							};
							self.css(styles).attr('src', settings.shim);
						};
						// apply position to 'active' elements
						if (settings.apply_positioning && self.is('a, input') && (self.css('position') === '' || self.css('position') == 'static')){
							self.css('position', 'relative');
						};
					});
				};
			});
		};
		
	})(jQuery);
	
	$(document).ready(function() {
		
		var gridState = new Array(0,0,0,1,1,2,2,0,4,4,4,
								  0,0,0,1,1,2,2,0,4,4,4,
								  0,0,0,3,3,3,3,3,3,3,3,
								  2,2,4,3,3,3,3,3,3,3,3,
								  2,2,1,1,0,0,1,1,1,1,1,
								  4,4,1,1,0,0,1,1,1,1,1);
		var colours = new Array(["blue","#18A3FF"],["pink","#DB2967"],["orange","#FF900A"],["green","#32C84E"],["yellow","#FFCD39"]);
		colours = $.shuffle(colours);
		
		var navi = $.browser;
		if(navi.msie && (parseFloat(navi.version, 10) < 9)){
			// bug fix to get rid of crappy IE outlines.
			$("#gridtext h1").css('background-color', colours[3][1]);
			$("#register").css('background-color', colours[1][1]);
			$("#block > #logo").css('background-color', colours[0][1]);
			
			$("#block > #logo img").supersleight();
			$("#register div.note").supersleight();
			
		}
									
		// order selector, xstart, ystart, xend, yend, opacity
		var gridElements = new Array(["logo",0,0,3,3,1], ["gridtext",3,2,11,4,1,"cycleText()"], ["register",6,4,11,6,1,"slideFieldset()"]);
		//var gridElements = new Array(["#logo",1,1,6,3,0], ["#gridtext",0,4,17,5,0.25]);
		//alert(gridElements[1]);
		
		var gridSize = 80;
	
		$("#block > *").css("opacity", "0");
		$("#block > *").css("position", "absolute");
		$("#block > #logo").css({"left":"0", "top":"0", "padding":"80px 20px", "z-index":"900"});
		$("#block > #gridtext").css({"left":"240px", "top":"160px", "height":"160px", "z-index":"901", "width":"640px"});
		$("#block > #gridtext h1").css({"position":"absolute", "left":"0", "top":"0","opacity":"0", "width":"610px","height":"118px"});
		$("#block > #register").css({"position":"absolute", "left":"480px", "top":"320px", "z-index":"902"});
		$("#register fieldset").css({"left": -$("#register fieldset").outerWidth()});
		$("#block input#emailaddress").focus(function(){
			$(this).css({"background-color":colours[4][1]})
		}).blur(function(){
			$(this).css({"background-color":"#FFFFFF"})
		});

		$("#block .active").mouseenter(function() {
			$(this).animate( {backgroundColor: '#DB2967'}, 500, 'linear');
		});
		
		$("#block .active").mouseleave(function() {
			$(this).animate( {backgroundColor: '#18A3FF'}, 500, 'linear');
		});
		
		
		var cols = $('#wrapper').width()/gridSize;
		var rows = $('#wrapper').height()/gridSize;
		//alert('rows: '+rows+'; cols: '+cols);
		var totalTiles = cols * rows;
		
		// LETS BUILD THOSE TILES
		for ( var num = 1; num <= totalTiles; num++ ){
			$('<div class="tile"> &nbsp;</div>').appendTo('#block').attr('id', 'tile_'+num);
			initTile($('#tile_'+num));
		}
		
		// bring in the tiles
		$(document).everyTime(5, function(i) {
  											fadeIt($('.tile')[i-1], 1);
											if(totalTiles == i){
												populatePage();
												//alert(totalTiles +' '+i);
											}
										}, totalTiles);

		
		// clear tiles and fade in page elements one by one..
		function populatePage () {
			var times = gridElements.length;
			$(document).everyTime(500, function(i) {
											var num = i-1;
											fadeTiles(gridElements[num][0], gridElements[num][1], gridElements[num][2], gridElements[num][3], gridElements[num][4], gridElements[num][5], gridElements[num][6]);
										}, times);
			
		}
		// $("#block > *").css("display", "block");
		
		function initTile(targ){
			var thiscolbg = gridState[num-1];
			
			targ.data("colorID", thiscolbg);
			
			tempcol = (thiscolbg+2) % colours.length;
			targ.css({opacity:"0", backgroundImage:"url(images/layout/"+colours[thiscolbg][0]+"_sprite.png)", backgroundColor: colours[tempcol][1], backgroundPosition:"-80px -80px"});
			//targ.supersleight();
			//targ.css({"opacity":"0"});
			//targ.html("<h3>"+num+'</h3>');

			targ.mouseenter(colRollEnter);
			targ.mouseleave(colRollLeave);
			targ.mousedown(colRollDown);
			targ.mouseup(colRollUp);
			//fadeIn(targ, num);
		
		};
		function colRollEnter() {
			
			var tempcol = $(this).data("colorID")+1;
			tempcol = tempcol % colours.length;
			//alert($(this).data("colorID") + " " + tempcol);
			//$(this).animate( {backgroundColor: colours[tempcol][1]}, 500, 'linear');
			$(this).animate( {backgroundColor: colours[tempcol][1]}, { queue: false, duration: 500, easing: 'linear' });

			//alert($(this));
			
			runReel($(this), gridSize, 3, 9);
			//alert($(this).data("timerId"));
		};
		
		function colRollLeave() {
			var tempcol = $(this).data("colorID")+2;
			tempcol = tempcol % colours.length;
			//$(this).animate( {backgroundColor: colours[tempcol][1]}, 500, 'linear');
			$(this).animate( {backgroundColor: colours[tempcol][1]}, { queue: false, duration: 500, easing: 'linear' });
			//alert(this);
			
			$("#block").stopTime("tile");
			//window.clearInterval($(this).data("timerId"));
		};
		
		function colRollDown() {
			
			//$(this).animate( {backgroundColor: '#FF0000'}, 500, 'linear');
			$(this).animate( {backgroundColor: '#FF0000'}, { queue: false, duration: 500, easing: 'linear' });
			
			var thiscol = $(this).data("colorID")+1;
			thiscol = thiscol % colours.length;
			
			$(this).data("colorID", thiscol);
			//alert(colours[$(this).data("colorID")]);
			$(this).css({backgroundImage:"url(images/layout/"+colours[$(this).data("colorID")][0]+"_sprite.png)"});
			//alert(this);
		};
		
		function colRollUp() {
			//$(this).animate( {backgroundColor: '#FED000'}, 500, 'linear');
			$(this).animate( {backgroundColor: '#FED000'}, { queue: false, duration: 500, easing: 'linear' });
			//alert(this);
		};

	
		function fadeIt(target, opac) {
			
			//target.animate( {opacity: opac, backgroundColor: '#18A3FF'}, 50, 'linear', function() { nextTile(xNum, yNum) });
			$(target).animate( {opacity: opac}, 500, 'linear');
			
			
		};
		
		var logoTiles = new Array();
		function fadeTiles (element, startX, startY, endX, endY, targetOpacity, funcCall){
			
			//var blockWidth = endX - startX;
			//var blockHeight = endY - startY;
			
			var blockGroup = new Array();
			// row by row..
			for( var y = startY; y < endY; y++ ) {
				for( var x = startX; x < endX; x++ ) {
					var $thisTile = $('#tile_' + parseInt((cols*y)+(x+1)) );
					$thisTile.addClass(element);
					blockGroup.push( $thisTile );
				}
			}
			if(element == "#logo"){
				logoTiles = blockGroup;
			}
			//alert(blockGroup);
			var blocks = blockGroup.length;
			$(document).everyTime(5, function(i) {
											var num = i-1;
											fadeIt(blockGroup[num], targetOpacity);
											if(blocks == i){
												//alert('element: '+ element + ' '+blocks +' '+i);
												if('#'+element != null && funcCall == undefined){
													fadeIt( $('#'+element), "1");
													
												}else if(element != null){
													$('#'+element).css("opacity", "1");
													//alert(funcCall);
													eval(funcCall);
												}
					
											}
											
										}, blocks);
			
		}
		function runReel(target, gridSize, cols, rows){
			//
			// stop existing reels
			$("#block").stopTime("tile");
			
			var bgpos = target.backgroundPosition();
			var parts = bgpos.split(" ");
			
			var xSpot = -1*(parseInt(parts[0])/gridSize);
			var ySpot = -1*(parseInt(parts[1])/gridSize);
			//alert('xSpot:'+xSpot+'; ySpot:'+ySpot);
			
			$('#block').everyTime(100, "tile", function(i) {
														 
															if(rows > ySpot){
																ySpot ++;
															}else if(cols > xSpot){
																ySpot = 1;
																xSpot ++;
															}else{
																ySpot = 1;
																xSpot = 1;
															}
															mcTileUpdate(target, xSpot, ySpot);
					
														}, 0);
			
			
		}
		
		function runScatter () {
			//alert('gonna run scatter. totalTiles:'+totalTiles);
			
			var scatterBlocks = new Array;
			//alert(logoTiles + " jq:"+$("#block .tile"));
			$("#block .tile").not('.logo').each(function() {
				scatterBlocks.push($(this));
			});
			scatterBlocks = $.shuffle(scatterBlocks);
			// exclude logoTiles
			
			$("#block").everyTime(10, function(i) {
  											scatter(scatterBlocks[i-1], 80, 3, 9);
											//if(totalTiles == i){
												//alert(totalTiles +' '+i);
											//}
										}, totalTiles);
	
			/*scatter($(".tile:eq(43)"), 80, 3, 9);*/
			
		}
		
		var counter = 0;
		function scatter(target, gridSize, cols, rows, cycles, framestop){
			// stop existing reels
			//$("#block").stopTime("tile");
			if( $.inArray(target, logoTiles) >= 0 ){
					alert("found "+target)
			}
			// scatter and draw groovy pattern
			// if framestop not set, randomize.
			if(framestop == undefined){
				framestop = Math.floor(Math.random()*cols*rows)+1;
			}
			if(cycles == undefined){
				cycles = Math.floor(Math.random()*2)+1;
			}
			var targX = Math.ceil(framestop/rows);
			var targY = (framestop%rows);
			
			//alert("cols="+cols+"; rows:"+rows+"; framestop:"+framestop+"; targX="+targX+"; targY="+targY+";cycles="+cycles);
			
			var bgpos = target.backgroundPosition();
			var parts = bgpos.split(" ");
			
			var xSpot = -1*(parseInt(parts[0])/gridSize);
			var ySpot = -1*(parseInt(parts[1])/gridSize);
			//alert('xSpot:'+xSpot+'; ySpot:'+ySpot);
			
			var cycleCount = 0;
			target.everyTime(100, function(i) {
														 
															if(rows > ySpot){
																ySpot ++;
															}else if(cols > xSpot){
																ySpot = 1;
																xSpot ++;
															}else{
																ySpot = 1;
																xSpot = 1;
																cycleCount = cycleCount+1;
															}
															
															if(cycleCount >= cycles){
																//alert(target.attr("id"));
																if(xSpot >= targX){
																	if(ySpot >= targY ){
																		target.stopTime();
																		counter +=1;
																		if( counter == ($("#block .tile").not('.logo').length) ){
																			// start over
																			counter=0;
																			cycleText();
																		}
																	}
																}
															}
															
															mcTileUpdate(target, xSpot, ySpot);
															
					
														}, 0);
			
			
		}
		function mcTileUpdate(element, xPos, yPos){
			
			//var blockWidth = endX - startX;
			//var blockHeight = endY - startY;
			var thisX = -1*(gridSize + ((xPos-1) * gridSize * 2));
			var thisY = -1*(gridSize + ((yPos-1) * gridSize * 2));
			//alert('thisX = '+thisX+'; thisY = '+thisY)
			element.css({backgroundPosition: thisX+'px '+thisY+'px'});
			//targ.html("<h3>"+num+'</h3>');

			//alert(thisX+'px '+thisY+'px '+image.width);
			//alert($(element).width());
			
		}
		
		$('#tile_61').click(slideFieldset);
		
		
		function slideFieldset() {
			
			var $lefty = $('#register fieldset');
			
			if(parseInt($lefty.css('left'),10) == 0){
			
				$lefty.animate({
						left: -$lefty.outerWidth()
					}, 750, 
					function() {
						$('#register').hide();
						$('#register div.note').hide();
					}
				);
				
			}else{
				$('#register').show();
				$lefty.animate({
						left: 0
					}, 750
				);
				
			}
			
		}
		
		function cycleText(){
			//$('#tile_26').unbind('click');

			targ = '#gridtext';
			$(targ).stopTime()
			//alert($(targ).attr('id'));
			var children = $(targ+' > *');
			var childCount = children.length;
			$(children).css({"opacity": "0"});
			$(targ).customFadeIn();
			//alert($(targ+' > *').length+' children');
			$(children[0]).animate( {opacity: 1}, 500, 'linear');
			
			$(targ).everyTime(7000, function(i) {
													var last = i-1;
													
													//if($(children[last]) && last != childCount-1){
													if($(children[last])){
														//fade out last
														
														/*
														NEXT LETS FADE OUT LAST AND SCATTER REEL WHENCOMPLETE
														*/
														
														$(children[last]).animate( {opacity: 0}, 500, 'linear');
													}
													if(i == childCount){
														$(targ).stopTime().customFadeOut(1000, runScatter);
														//$('#tile_26').click(cycleText);
														//alert('runthrough')
														//$(targ).css({"cursor":"pointer"});
														//$(targ).click(function() {
															//				});
														
													}
													if($(children[i])){
														//fade in new
														$(children[i]).oneTime(500, function() {
																					$(children[i]).animate( {opacity: 1}, 500, 'linear');
																					});
														
													}
													
					
												}, childCount);
			
		}
		// show a simple loading indicator
		var loader = $('input.active');
		$('input.active').ajaxStart(function() {
			
			$(this).replaceWith('<img src="images/layout/loading.gif" alt="processing..." />');
			
		}).ajaxStop(function() {
			
			$(this).replaceWith(loader);
			
		}).ajaxError(function(a, b, e) {
			throw e;
		});
		
		/*var results = $('<div id="results"></div>')
			.css({position: "absolute", top: "0", left: "0"})
			.appendTo("#register fieldset");*/
		var v = $("#register").validate({
			submitHandler: function(form) {
				$(form).ajaxSubmit({
					//target: "#results",
					clearForm: true,
					dataType:  'json',
					success: processResponse
				});
			},
			errorLabelContainer: $("#register div.note")
		});
		function processResponse(responseText, statusText, xhr, $form)  { 
			
			//var message = $('message', responseText).text(); 
			//var status = $('status', responseText).text(); 
			if(statusText == "success"){
				//alert('responseText: \n' + responseText); 
				$("#register").html('<fieldset><h3>Thank you, your email address has been submitted. Please check your inbox to confirm subscription.</h3></fieldset>');
    			//alert(message); 
				var hideaway = setTimeout(slideFieldset,5000);
			}
			
		} 
		$("#reset").click(function() {
			v.resetForm();
		});
		
		
	}); 