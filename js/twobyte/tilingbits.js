// JavaScript Document

/* ###########
	
	READ AND LEARN, KNOWLEDGE FREES US ALL.
	PLEASE KEEP CREDIT INTACT IF RECYCLING.
	TOBY TREMBATH 2010
	http://twobyte.com
	
	############# */
	
	//var randomnumber=Math.floor(Math.random()*11);
	//where 11 dictates that the random number will fall between 0-10. 
	//To increase the range to, say, 100, simply change 11 to 101 instead.
	
	$(document).ready(function() {
	
		$("#block > *").css("opacity", "0");
		$("#block > *").css("position", "absolute");
		$("#block > #logo").css({"left":"50px", "top":"50px", "z-index":"900"});
		$("#block > #gridtext").css({"left":"50px", "top":"200px", "z-index":"901"});
		$("#block > #register").css({"left":"302px", "top":"400px", "z-index":"902"});
		
		$("#block .active").mouseenter(function() {
			$(this).animate( {backgroundColor: '#FF0033'}, 500, 'linear');
		});
		
		$("#block .active").mouseleave(function() {
			$(this).animate( {backgroundColor: '#075482'}, 500, 'linear');
		});
		
		// order selector, xstart, ystart, xend, yend, opacity
		//var gridElements = new Array(["#logo",1,1,6,3,0], ["#gridtext",0,4,17,5,0.25], ["#register",6,8,7,9,0.25]);
		var gridElements = new Array(["#logo",1,1,6,3,0], ["#gridtext",0,4,17,7,0.25], ["#register",6,8,16,9,1]);
		//var gridElements = new Array(["#logo",1,1,6,3,0], ["#gridtext",0,4,17,5,0.25]);
		//alert(gridElements[1]);
		
		var gridSize = 50;
		
		
		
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
		jQuery.fjTimerEach({
			interval: 5,
			//pace of entry
			tick: function(counter, object) {
					//alert("tick:" + counter + " - " + object);
					fadeIt(object, 1);
			},
			array: $('.tile'),
			onComplete: function() {
					//$("#block > *").css("opacity", "1");
					//fadeTiles(0, 1, 1, 6, 3);
					populatePage();
			}
		})
		
		/*$('#tile_142').click(function() {
			$('#register').slideToggle('fast');
		});*/
		
		$('#tile_142').click(function() {
			
			var $lefty = $('#register fieldset');
			$lefty.animate({
				left: parseInt($lefty.css('left'),10) == 0 ?
				-$lefty.outerWidth() :
				0
			});
		});
		
		
		// clear tiles and fade in page elements one by one..
		function populatePage () {
			//enter page elements
			jQuery.fjTimerEach({
				interval: 500,
				tick: function(counter, object) {
						//alert("tick:" + counter + " - " + object + " - " + object[5]);
						//fadeTiles (element, startX, startY, endX, endY, targetOpacity);
						fadeTiles(object[0], object[1], object[2], object[3], object[4], object[5]);
				},
				array: gridElements
				
			})
		}
		// $("#block > *").css("display", "block");
		
		function initTile(targ){
			
			targ.css('opacity','0');
			//targ.html("<h3>"+num+'</h3>');

			targ.mouseenter(colRollEnter);
			targ.mouseleave(colRollLeave);
			targ.mousedown(colRollDown);
			targ.mouseup(colRollUp);
			//fadeIn(targ, num);
		
		};
		function colRollEnter() {
			$(this).animate( {backgroundColor: '#FED000'}, 500, 'linear');
			//alert(this);
		};
		
		function colRollLeave() {
			$(this).animate( {backgroundColor: '#18A3FF'}, 500, 'linear');
			//alert(this);
		};
		
		function colRollDown() {
			$(this).animate( {backgroundColor: '#FF0000'}, 500, 'linear');
			//alert(this);
		};
		
		function colRollUp() {
			$(this).animate( {backgroundColor: '#FED000'}, 500, 'linear');
			//alert(this);
		};

	
		function fadeIt(target, opac) {
			
			//target.animate( {opacity: opac, backgroundColor: '#18A3FF'}, 50, 'linear', function() { nextTile(xNum, yNum) });
			$(target).animate( {opacity: opac}, 500, 'linear');
			
			
		};
		
		function fadeTiles (element, startX, startY, endX, endY, targetOpacity){
			
			//var blockWidth = endX - startX;
			//var blockHeight = endY - startY;
			
			var blockGroup = new Array();
			
			// row by row..
			for( var y = startY; y < endY; y++ ) {
				for( var x = startX; x < endX; x++ ) {
					blockGroup.push( $('#tile_' + parseInt((cols*y)+(x+1)) ) );
				}
			}
			
			jQuery.fjTimerEach({ 

				interval: 5, 
				tick: function(counter, object) { 
					//alert("tick:" + counter + " - " + object); 
					fadeIt(object, targetOpacity);
				}, 
				array: blockGroup,
				onComplete: function() {
					//alert(element);
					if(element != null){
						fadeIt( $(element), "1");
						//alert($(element))
					}else{
						//mcTileUpdate($('#tile_33'), '#013958', 'images/layout/bitreel01.gif', 1, 0);
						runReel('images/layout/bitreel01.gif', $('#tile_33'), '#013958');
						//alert('NO '+$(element))
					}
				}
			});
		
			
		}
		function runReel(image, target, bgColor){
			
			var sprite = new Image(); 
			sprite.src = image;
			
			var xClicks = sprite.width/gridSize;
			var yClicks = sprite.height/gridSize;
			//alert(xClicks +' x '+ yClicks);
			
			var frames = new Array();
			
			for(var gX = 0; gX < xClicks; gX++){
				
				for(var gY =0; gY <yClicks; gY++){
					frames.push( [gX,gY] );
				}
			}


			//alert(typeof frames);
			//mcTileUpdate($(target), bgColor, image, gX, gY)
			
			jQuery.fjTimerEach({ 

				interval: 150, 
				tick: function(counter, object) { 
					//alert("tick:" + counter + " - " + object); 
					mcTileUpdate($(target), bgColor, image, object[0], object[1])
				}, 
				array: frames,
				onComplete: function() {
					//alert(element);
					runReel('images/layout/bitreel01.gif', $('#tile_33'), '#013958');
				}
			});
			
			
		}
		function mcTileUpdate(element, bgColor, image, xPos, yPos){
			
			//var blockWidth = endX - startX;
			//var blockHeight = endY - startY;
			var thisX = (-xPos * gridSize) - 2;
			var thisY = (-yPos * gridSize) - 2;
			var reel = "url("+image+")";
			$(element).css({'background-color' : bgColor, 'background-image': reel, 'background-position': thisX+'px '+thisY+'px'});
			//targ.html("<h3>"+num+'</h3>');

			//alert(thisX+'px '+thisY+'px '+image.width);
			//alert($(element).width());
			
		}
		
		//fadeTiles(0, 1, 1, 6, 3);
		/*
		var gridState = array(1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,
								17,18,19,20,21,22,23,24,25,26,27,28,29,30,32,
								33,34,35,36,37,38,39,40,41,42,43,44,45,46,47);
		
		*/
								
	}); 