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
	//  jQuery IE Fade Fix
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
	
	})(jQuery); 

	(function($) {
		  jQuery.fn.backgroundPosition = function() {
			  var p = $(this).css('background-position');
			  if(typeof(p) == 'undefined') return $(this).css('background-position-x') + ' ' + $(this).css('background-position-y');
			  else return p;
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
		
		if(jQuery.browser.msie) {
			// bug fix to get rid of crappy IE outlines.
			$("#gridtext h1").css('background-color', colours[3][1]);
			$("#register").css('background-color', colours[1][1]);
			$("#block > #logo").css('background-color', colours[0][1]);
			
		}
									
		// order selector, xstart, ystart, xend, yend, opacity
		var gridElements = new Array(["#logo",0,0,3,3,1], ["#gridtext",3,2,11,4,1,"cycleChildren('#gridtext')"], ["#register",6,4,11,6,1,"slideFieldset()"]);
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
			/*
			//enter page elements
			jQuery.fjTimerEach({
				interval: 500,
				tick: function(counter, object) {
						//alert("tick:" + counter + " - " + object + " - " + object[5]);
						//fadeTiles (element, startX, startY, endX, endY, targetOpacity);
				},
				array: gridElements
				
			})*/
		}
		// $("#block > *").css("display", "block");
		
		function initTile(targ){
			var thiscolbg = gridState[num-1];
			
			targ.data("colorID", thiscolbg);
			targ.css({opacity:"0", backgroundImage:"url(images/layout/"+colours[thiscolbg][0]+"_sprite.png)", backgroundPosition:"-80px -80px"});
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
		
		function fadeTiles (element, startX, startY, endX, endY, targetOpacity, funcCall){
			
			//var blockWidth = endX - startX;
			//var blockHeight = endY - startY;
			
			var blockGroup = new Array();
			// row by row..
			for( var y = startY; y < endY; y++ ) {
				for( var x = startX; x < endX; x++ ) {
					blockGroup.push( $('#tile_' + parseInt((cols*y)+(x+1)) ) );
				}
			}
			//alert(blockGroup);
			var blocks = blockGroup.length;
			$(document).everyTime(5, function(i) {
											var num = i-1;
											fadeIt(blockGroup[num], targetOpacity);
											if(blocks == i){
												//alert('element: '+ element + ' '+blocks +' '+i);
												if(element != null && funcCall == undefined){
													fadeIt( $(element), "1");
													
												}else if(element != null){
													$(element).css("opacity", "1");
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
		
		function cycleChildren(){
			$('#tile_26').unbind('click');

			targ = '#gridtext';
			//alert($(targ).attr('id'));
			var children = $(targ+' > *');
			var childCount = children.length;
			$(children).css({"opacity": "0"});
			$(targ).customFadeIn();
			//alert($(targ+' > *').length+' children');
			$(children[0]).animate( {opacity: 1}, 500, 'linear');
			
			$(targ).everyTime(7000, function(i) {
													var last = i-1;
													
													if($(children[last]) && last != childCount-1){
														//fade out last
														$(children[last]).animate( {opacity: 0}, 500, 'linear');
													}
													if(i == childCount){
														//alert('runthrough')
														$(targ).css({"cursor":"pointer"});
														$(targ).click(function() {
																			   	$(targ).stopTime().customFadeOut(1000);
																				$('#tile_26').click(cycleChildren);
																			});
														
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
					dataType:  'xml',
					success: processResponse
				});
			},
			errorLabelContainer: $("#register div.note")
		});
		function processResponse(responseText, statusText, xhr, $form)  { 
			
			var message = $('message', responseText).text(); 
			//var status = $('status', responseText).text(); 
			if(statusText == "success"){
				//alert('responseText: \n' + responseText); 
				$("#register").html('<fieldset><h3>'+ message +'</h3></fieldset>');
    			//alert(message); 
				var hideaway = setTimeout(slideFieldset,5000);
			}
			
		} 
		$("#reset").click(function() {
			v.resetForm();
		});
		
		
	}); 